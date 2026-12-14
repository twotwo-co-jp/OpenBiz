-- 発行した請求書と操作の記録は、アプリのバグや手作業の SQL でも書き換えられないよう、データベース側で守る。

-- 1) 請求書: 下書きだけ自由に編集・削除できる。発行済みは「入金済みにする」以外の変更を禁止する。
CREATE FUNCTION invoices_guard() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    IF OLD.status <> 'draft' THEN
      RAISE EXCEPTION '発行済みの請求書は削除できません' USING ERRCODE = 'integrity_constraint_violation';
    END IF;
    RETURN OLD;
  END IF;

  IF OLD.status = 'draft' THEN
    IF NEW.status = 'paid' THEN
      RAISE EXCEPTION '下書きの請求書は、発行してからでないと入金済みにできません' USING ERRCODE = 'integrity_constraint_violation';
    END IF;
    RETURN NEW;
  END IF;

  IF OLD.status = 'paid' THEN
    RAISE EXCEPTION '入金済みの請求書は変更できません' USING ERRCODE = 'integrity_constraint_violation';
  END IF;

  -- OLD.status = 'issued': 状態を paid にする(paid_at を入れる)ことだけが許される
  IF NEW.status NOT IN ('issued', 'paid') THEN
    RAISE EXCEPTION '発行済みの請求書を下書きに戻すことはできません' USING ERRCODE = 'integrity_constraint_violation';
  END IF;
  IF (NEW.id, NEW.tenant_id, NEW.number, NEW.client_name, NEW.issue_date, NEW.due_date, NEW.qualified, NEW.withholding,
      NEW.net, NEW.tax, NEW.total, NEW.withholding_amount, NEW.payable, NEW.issuer, NEW.created_at, NEW.issued_at)
     IS DISTINCT FROM
     (OLD.id, OLD.tenant_id, OLD.number, OLD.client_name, OLD.issue_date, OLD.due_date, OLD.qualified, OLD.withholding,
      OLD.net, OLD.tax, OLD.total, OLD.withholding_amount, OLD.payable, OLD.issuer, OLD.created_at, OLD.issued_at) THEN
    RAISE EXCEPTION '発行済みの請求書の内容は変更できません。訂正するときは、取り消して新しく発行してください' USING ERRCODE = 'integrity_constraint_violation';
  END IF;
  RETURN NEW;
END;
$$;
--> statement-breakpoint
CREATE TRIGGER invoices_guard BEFORE UPDATE OR DELETE ON invoices FOR EACH ROW EXECUTE FUNCTION invoices_guard();
--> statement-breakpoint

-- 2) 明細: 親の請求書が下書きのときだけ、追加・変更・削除できる。
CREATE FUNCTION invoice_items_guard() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
  parent_status text;
BEGIN
  SELECT status INTO parent_status FROM invoices WHERE id = COALESCE(NEW.invoice_id, OLD.invoice_id);
  -- 親がすでに無い(下書きの削除に伴う連鎖削除)ときは通す
  IF parent_status IS NOT NULL AND parent_status <> 'draft' THEN
    RAISE EXCEPTION '発行済みの請求書の明細は変更できません' USING ERRCODE = 'integrity_constraint_violation';
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;
--> statement-breakpoint
CREATE TRIGGER invoice_items_guard BEFORE INSERT OR UPDATE OR DELETE ON invoice_items FOR EACH ROW EXECUTE FUNCTION invoice_items_guard();
--> statement-breakpoint

-- 3) 操作の記録: 追記だけ。書き換え・削除・全消去を禁止する。
CREATE FUNCTION audit_log_append_only() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION '操作の記録は書き換え・削除できません' USING ERRCODE = 'integrity_constraint_violation';
END;
$$;
--> statement-breakpoint
CREATE TRIGGER audit_log_no_update BEFORE UPDATE OR DELETE ON audit_log FOR EACH ROW EXECUTE FUNCTION audit_log_append_only();
--> statement-breakpoint
CREATE TRIGGER audit_log_no_truncate BEFORE TRUNCATE ON audit_log FOR EACH STATEMENT EXECUTE FUNCTION audit_log_append_only();
