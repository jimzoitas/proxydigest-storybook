import{i as o}from"./iframe-snrmB4nh.js";import{H as B}from"./store-C7QKw3qT.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-Cvf4yH7k.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DUDITXua.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BhTfD5VZ.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-f3jZMN_Q.js";import"./createLucideIcon-DuQp4mt0.js";import"./scale-PGFjrnli.js";import"./flask-conical-BdmoPIuZ.js";import"./square-pen-DhAtI0rc.js";import"./index-DT6LA2Gi.js";import"./index-CRwRjB5t.js";import"./index-BoHotjR1.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-DqK0lhm2.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CyUd_LR4.js";import"./useRender-oz-3--eE.js";import"./useRenderElement-BMqBeobL.js";import"./Indicator-oosZYB5g.js";import"./cn-a2cGjBH1.js";import"./Button-D4un3TI7.js";import"./useButton-DmX1Tacp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BFc0fVzT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DayO175s.js";import"./Typography-BM4Vkh-T.js";import"./tooltip-B5fO3Ezj.js";/* empty css                 */import"./overlay-anchored-T5MBsLUs.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-C5_60GmH.js";import"./ReactStore-CoYVv9W-.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DZjOfIx7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-vjcbC3Vq.js";import"./with-selector-D4gKcW_y.js";import"./FloatingRootStore-ev8v7zzF.js";import"./useOpenChangeComplete-8_2FpptF.js";import"./useAnimationFrame-D51Dap7G.js";import"./useOnMount-DDNdZcNC.js";import"./useTimeout-BBQymEmj.js";import"./useTransitionStatus-BVZuZOle.js";import"./store-CTYNcLWf.js";import"./useValueAsRef-xzBFxz3Q.js";import"./useBaseUiId-DGqih4xV.js";import"./safePolygon-D1J0rEKB.js";import"./useFocus-BmOpTAs9.js";import"./usePopupHandleStore-D53L32OC.js";import"./FloatingPortalLite-DTH5wfu0.js";import"./usePositioner-BiH-K8TK.js";import"./DirectionContext-DfNlpfU_.js";import"./as-child-button-CMqh-22x.js";import"./overlay-events-kmsJrsmx.js";/* empty css                            */import"./PopoverPopup-CLaAloVf.js";import"./useTriggerFocusGuards-bRWcsg0W.js";import"./useOpenInteractionType-Djpn7YY9.js";import"./useValueChanged-B-WYrg0W.js";import"./inertValue-CcXPAfmw.js";import"./useTriggerSwitchTransition-raJ-L0-N.js";import"./useAnchoredPopupScrollLock-DC-M0TC3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CANSYYyI.js";import"./PreviewCardPopup-BTMwitND.js";import"./use-group-length-DfMnM0fO.js";import"./tooltip-core-D_oZd4IM.js";import"./dialog-core-CNTadJqn.js";/* empty css                            */import"./dialog-Du59aR1h.js";import"./overlay-dialog-BK0qofUO.js";import"./AlertDialogTrigger-BjdCbBWs.js";import"./DialogTrigger-HrOkhOOE.js";import"./DialogRoot-ChrAtj9X.js";import"./x-DYBW5svR.js";import"./useTranslation-lcwFJqn8.js";import"./DocumentTypeBadge-DktSzLcn.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        documents: {
          uploadSessions: [failedSession, staleSession],
          uploadSessionsLoading: false,
          activeBatches: {},
          hiddenSessionIds: []
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await expect(canvas.getByRole("button", {
      name: i18n.t("documents:upload.dismissAction")
    })).toBeEnabled();
    const hideAction = canvas.getByRole("button", {
      name: i18n.t("documents:upload.hideStuckAction")
    });
    await userEvent.click(hideAction);
    const dialog = await body.findByRole("dialog", {
      name: i18n.t("documents:upload.sessions.hideConfirm.title")
    });
    await expect(within(dialog).getByRole("button", {
      name: i18n.t("documents:upload.sessions.hideConfirm.confirmLabel")
    })).toBeEnabled();
    await userEvent.click(within(dialog).getByRole("button", {
      name: i18n.t("documents:upload.sessions.hideConfirm.cancelLabel")
    }));
    await waitFor(() => expect(body.queryByRole("dialog")).not.toBeInTheDocument());
    await expect(canvas.getByText(staleSession.original_filename)).toBeInTheDocument();
    await expect(getCurrentStoryStore().getState().documents.hiddenSessionIds).toEqual([]);
    await expect(canvas.getByText(failedSession.original_filename)).toBeInTheDocument();
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        documents: {
          uploadSessions: [activeSession],
          uploadSessionsLoading: false,
          activeBatches: {
            [activeBatch.batchId]: activeBatch
          },
          hiddenSessionIds: []
        }
      }
    },
    docs: {
      description: {
        story: "A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(activeSession.original_filename)).toBeInTheDocument();
    await expect(canvas.getByText("Uploading…")).toBeInTheDocument();
    await expect(canvas.queryByRole("button", {
      name: i18n.t("documents:upload.dismissAction")
    })).not.toBeInTheDocument();
    await expect(canvas.queryByRole("button", {
      name: i18n.t("documents:upload.hideStuckAction")
    })).not.toBeInTheDocument();
  }
}`,...r.parameters?.docs?.source}}};const st=["FailedAndStaleUploads","ActiveUpload"];export{r as ActiveUpload,s as FailedAndStaleUploads,st as __namedExportsOrder,at as default};
