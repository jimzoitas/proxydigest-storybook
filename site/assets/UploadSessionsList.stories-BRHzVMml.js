import{i as o}from"./iframe-CWT8Fsp-.js";import{G as B}from"./store-CdGUr0y7.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-DHBmjM8I.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DZvmLK4a.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BeXwD1j5.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Ijyfiz00.js";import"./createLucideIcon-C4HzpD4h.js";import"./scale-CUNlVrVA.js";import"./flask-conical-C2Qo2KZy.js";import"./square-pen-o6Fee8MC.js";import"./index-B2sStGCH.js";import"./index-DgmKe9t2.js";import"./index-CWXQirQB.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-D3ngEmW2.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BEEJjsKr.js";import"./useRender-DtjCEldY.js";import"./useRenderElement-C-4xE0Tj.js";import"./Indicator-QENL9Nbm.js";import"./cn-a2cGjBH1.js";import"./Button-Br5MRwqy.js";import"./useButton-GmnsL-s4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-VsLsfPk5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BiXCc7YT.js";import"./Typography-DU0KqrRJ.js";import"./tooltip-BA6J54Cn.js";/* empty css                 */import"./overlay-anchored-Cd4lOIM_.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-DUvlrGN9.js";import"./ReactStore-ynz4KxX4.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CWbMNCow.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIpmqs2k.js";import"./with-selector-BIjRgZQ-.js";import"./FloatingRootStore-gQjdyyuN.js";import"./useOpenChangeComplete-VHPLWzMe.js";import"./useAnimationFrame-DQkhMjpF.js";import"./useOnMount-4Fe3eXBu.js";import"./useTimeout-MgtvuwX8.js";import"./useTransitionStatus-BGHBi9tQ.js";import"./store-nevYmwNe.js";import"./useValueAsRef-DDcj5vKZ.js";import"./useBaseUiId-CO02bo3d.js";import"./safePolygon-FcpdVg_Z.js";import"./useFocus-CigDy9W_.js";import"./usePopupHandleStore-Cgamlkr_.js";import"./FloatingPortalLite-C_hCUef9.js";import"./usePositioner-B_5HIfZd.js";import"./DirectionContext-D4Bhp0so.js";import"./as-child-button-CdD33pwj.js";import"./overlay-events-C2v5YSm2.js";/* empty css                            */import"./PopoverPopup-D03DnROs.js";import"./useTriggerFocusGuards-BT5PwDdb.js";import"./useOpenInteractionType-5-ghL4X7.js";import"./useValueChanged-VsjMvpcE.js";import"./inertValue-K5M7N8sp.js";import"./useTriggerSwitchTransition-DoLxlsVc.js";import"./useAnchoredPopupScrollLock-B9HpiL2C.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DcQBLkj3.js";import"./PreviewCardPopup-DSYZCEUI.js";import"./use-group-length-6pW5wUX0.js";import"./tooltip-core-Dql0gYXO.js";import"./dialog-core-BxI4Tj3a.js";/* empty css                            */import"./dialog-6bcuyRGc.js";import"./overlay-dialog-DtaVsUcx.js";import"./AlertDialogTrigger-xgkB_WVr.js";import"./DialogTrigger-BahD3W8N.js";import"./DialogRoot-D7Ztezum.js";import"./x-DAm-tIxv.js";import"./useTranslation-CnIGzZmF.js";import"./DocumentTypeBadge-CSmaV909.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
