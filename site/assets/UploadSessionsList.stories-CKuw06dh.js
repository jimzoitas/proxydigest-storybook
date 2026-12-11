import{i as o}from"./iframe-DYGtioNv.js";import{F as B}from"./store-DidLFVOI.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-AzvL9FuW.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CyWqVQze.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-zAHnjv4x.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BJR3Te4b.js";import"./createLucideIcon-B30igjAy.js";import"./scale-B5ICycLe.js";import"./flask-conical-B5aed-SI.js";import"./square-pen-BVKrH86k.js";import"./index-DTG9qnIc.js";import"./index-CCW05IfG.js";import"./index-PRhq--oT.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-X03ApB4C.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DEgavJSF.js";import"./useRender-BbLL4HO0.js";import"./useRenderElement-DR3yhRnt.js";import"./Indicator-B3J7QFkt.js";import"./cn-a2cGjBH1.js";import"./Button-DJEJvCoY.js";import"./useButton-CZC1Taps.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BXLmo7rr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BjWcAAyD.js";import"./Typography-Co81abdc.js";import"./tooltip-BmaNJ56p.js";/* empty css                 */import"./overlay-anchored-D8nH3WU-.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-X0oB4fQa.js";import"./ReactStore-CR3ggEkW.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DHJMwsQt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CGOFJCXM.js";import"./with-selector-BSskySs7.js";import"./FloatingRootStore-C3be6JX-.js";import"./useOpenChangeComplete-J8EMYJEZ.js";import"./useAnimationFrame-BSs2bGIB.js";import"./useOnMount-B-3VP2wt.js";import"./useTimeout-Do_ZeejS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D_J_jPTp.js";import"./store-D_tAk4w5.js";import"./useValueAsRef-D7f4RCu5.js";import"./useBaseUiId-NKF3W0KO.js";import"./safePolygon-G0NNuTRR.js";import"./useFocus-Cr_RS8qW.js";import"./usePopupHandleStore-BUu457le.js";import"./FloatingPortalLite-DpXmVHVa.js";import"./usePositioner-BwrgRt0m.js";import"./DirectionContext-2P05GK62.js";import"./as-child-button-BtQ8GhYB.js";import"./overlay-events-CaRYTx_d.js";/* empty css                            */import"./PopoverPopup-BlrWXPC_.js";import"./useTriggerFocusGuards-DIpeFpOt.js";import"./useOpenInteractionType-Ci_5a6JB.js";import"./useValueChanged-MzWuq7IR.js";import"./inertValue-GICdfivF.js";import"./useTriggerSwitchTransition-CY3XOl3_.js";import"./useAnchoredPopupScrollLock-C_KrHU0K.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-N-oV0ow1.js";import"./PreviewCardPopup-Ddp9yHC2.js";import"./use-group-length-C7bC8JFm.js";import"./tooltip-core-xcoJ5KKR.js";import"./dialog-core-hWi3hp-J.js";/* empty css                            */import"./dialog-CEnw9T9a.js";import"./overlay-dialog-BCmajwwk.js";import"./AlertDialogTrigger-ChovHHiY.js";import"./DialogTrigger-Daan6zNx.js";import"./DialogRoot-BMNLL6L4.js";import"./x-m2p9NyBC.js";import"./useTranslation-CKumDcMe.js";import"./DocumentTypeBadge-DDYCIcrp.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},st={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};const rt=["FailedAndStaleUploads","ActiveUpload"];export{r as ActiveUpload,s as FailedAndStaleUploads,rt as __namedExportsOrder,st as default};
