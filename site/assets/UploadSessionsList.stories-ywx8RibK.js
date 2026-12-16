import{i as o}from"./iframe-8giiUca0.js";import{H as B}from"./store-ay0UOAsI.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-BVbzhCHD.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CKnbq4-n.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BatATAzy.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-B8Zr48vc.js";import"./createLucideIcon-DLX_PaVS.js";import"./scale-RcMVp7tE.js";import"./flask-conical-uQBbht-1.js";import"./square-pen-CSLVM50L.js";import"./index-DdMRPZQR.js";import"./index-BfjHTeGT.js";import"./index-DYdBnIKW.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-DEp4WlBV.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-27NY2WGb.js";import"./useRender-7qcEVVOd.js";import"./useRenderElement-D871uJlz.js";import"./Indicator-D0SpAe-x.js";import"./cn-a2cGjBH1.js";import"./Button-CnTbqqkM.js";import"./useButton-Dltlc5pp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CNHB_QkI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BfLcYm-7.js";import"./Typography-D553BaFI.js";import"./tooltip-DMkVA3v6.js";/* empty css                 */import"./overlay-anchored-aE-okA7T.js";import"./numeric-defaults-wITmVIrV.js";import"./TooltipProvider-Dsee6Lul.js";import"./ReactStore-D_jgBNT6.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DwrMxe_0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-g1UMCjhE.js";import"./with-selector-DyKZ7KoU.js";import"./FloatingRootStore-C_THYSha.js";import"./useOpenChangeComplete-Sb7yyW82.js";import"./useAnimationFrame-BN2mE4s4.js";import"./useOnMount-f8jPDTbI.js";import"./useTimeout-CiOKA0Ow.js";import"./useTransitionStatus-D-9MVNkT.js";import"./store-CQQCkQ3M.js";import"./useValueAsRef-Bh5pCAVJ.js";import"./useBaseUiId-DEDWg-gg.js";import"./safePolygon-BMko0zK9.js";import"./useFocus-DFQsOQV6.js";import"./usePopupHandleStore-DN6nhIYI.js";import"./FloatingPortalLite-CClgXSJp.js";import"./usePositioner-DeEWtE75.js";import"./DirectionContext-CTx26Nb_.js";import"./as-child-button-C5EOo_-A.js";import"./overlay-events-D5oTNYUj.js";/* empty css                            */import"./PopoverPopup-Bw9vH1-O.js";import"./useTriggerFocusGuards-DfGEweRa.js";import"./useOpenInteractionType-0cRJHwuN.js";import"./useValueChanged-B_kPolvw.js";import"./inertValue-BPCpLSM2.js";import"./useTriggerSwitchTransition-BkemYK7G.js";import"./useAnchoredPopupScrollLock-Otx8BCOV.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DN3yprNd.js";import"./PreviewCardPopup-wKQQsJPC.js";import"./use-group-length-D1BThEj3.js";import"./tooltip-core-Bo8PEgKG.js";import"./dialog-core-CGCaYzMB.js";/* empty css                            */import"./dialog-Bx3OQOmU.js";import"./overlay-dialog-DXk6lao6.js";import"./AlertDialogTrigger-C1D8346p.js";import"./DialogTrigger-DtWAz43P.js";import"./DialogRoot-Bqbwnw5Y.js";import"./x-ChniEzhR.js";import"./useTranslation-BsWPXkYw.js";import"./DocumentTypeBadge-BM_QaNEn.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
