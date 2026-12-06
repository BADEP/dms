/** @odoo-module **/

import {Chatter} from "@mail/chatter/web_portal_project/chatter";
import {patch} from "@web/core/utils/patch";
import {useService} from "@web/core/utils/hooks";

patch(Chatter.prototype, {
    setup() {
        super.setup(...arguments);
        this.action = useService("action");
    },
    _onAddDmsFile() {
        this.action.doAction(
            "dms_attachment_link.action_dms_file_wizard_selector_dms_attachment_link",
            {
                additionalContext: {
                    active_id: this.state.thread.id,
                    active_ids: [this.state.thread.id],
                    active_model: this.state.thread.model,
                },
                onClose: async () => {
                    await this._onAddedDmsFile();
                },
            }
        );
    },
    onClickAddAttachments(ev) {
        ev.stopPropagation();
        this.closeSearch();
        const isOpening = this.state.activePanel !== this.CHATTER_PANEL.ATTACHMENT;
        this.state.activePanel = isOpening
            ? this.CHATTER_PANEL.ATTACHMENT
            : this.CHATTER_PANEL.NONE;
        this.discardAttachmentSelection();
        if (isOpening) {
            this.rootRef().scrollTop = 0;
            this.state.thread.scrollTop = "bottom";
        }
    },
    async _onAddedDmsFile() {
        this.reloadParentView();
    },
});
