# Copyright 2023 Tecnativa - Víctor Martínez
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.addons.dms.tests.common import DocumentsBaseCase


class TestDmsAttachmentLink(DocumentsBaseCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.partner = cls.env["res.partner"].create({"name": "Test partner"})
        storage = cls.create_storage()
        directory = cls.create_directory(storage=storage)
        cls.dms_file = cls.create_file(directory=directory)

    def test_add_url_attachment(self):
        attachment = self.dms_file.with_context(
            active_model=self.partner._name,
            active_id=self.partner.id,
        ).action_create_attachment_from_record()
        self.assertEqual(attachment.name, self.dms_file.name)
        self.assertEqual(attachment.raw, self.dms_file.content)
