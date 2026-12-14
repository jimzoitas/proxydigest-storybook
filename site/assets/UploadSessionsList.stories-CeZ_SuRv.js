import{i as o}from"./iframe-0dJlRYZZ.js";import{H as B}from"./store-DKYK2ryw.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-CQphXav-.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CjcJhPv5.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CV2EfxtC.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CV6PzEd-.js";import"./createLucideIcon-CVjIjz0e.js";import"./scale-C9IZDSez.js";import"./flask-conical-BYgV4n8I.js";import"./square-pen-BF4y50C_.js";import"./index-CxaxU-Ku.js";import"./index-DS8CI1yP.js";import"./index-D8-ZDdEu.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-CpHBDeAH.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B3SIkUMr.js";import"./useRender-CR5RJLhi.js";import"./useRenderElement-CtfoaApe.js";import"./Indicator-nX8V-88i.js";import"./cn-a2cGjBH1.js";import"./Button-BTwk_0Wm.js";import"./useButton-BrDcSRri.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BUmkl9W7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CHPRFdzp.js";import"./Typography-c0lQMQ0x.js";import"./tooltip-BJBlljd3.js";/* empty css                 */import"./overlay-anchored-CF8e8Fag.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-DFCcIL8q.js";import"./ReactStore-CQrjhIGv.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Crp4-T2R.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BW83Wz31.js";import"./with-selector--FgN9Yh9.js";import"./FloatingRootStore-Cgbg79qz.js";import"./useOpenChangeComplete-CorKjXWM.js";import"./useAnimationFrame-CmnxM63w.js";import"./useOnMount-C0VX5Oeu.js";import"./useTimeout-9B4iuANR.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CnMSzv5o.js";import"./store-DEZ7v_so.js";import"./useValueAsRef-BSZ2Tzyv.js";import"./useBaseUiId-w07AeG6P.js";import"./safePolygon-DhbdgVEQ.js";import"./useFocus-D15sRn4d.js";import"./usePopupHandleStore-gn5uD9Tq.js";import"./FloatingPortalLite-C20-Omii.js";import"./usePositioner-DVoHLx5w.js";import"./DirectionContext-BLqdx_EC.js";import"./as-child-button-DT9ZGg5U.js";import"./overlay-events-CRfTX8N5.js";/* empty css                            */import"./PopoverPopup-wQLt2AC3.js";import"./useTriggerFocusGuards-DKe4CezV.js";import"./useOpenInteractionType-BF_2Daej.js";import"./useValueChanged-CcyQFOIq.js";import"./inertValue-CcvJbnC8.js";import"./useTriggerSwitchTransition-BWQXb8SB.js";import"./useAnchoredPopupScrollLock-DnkG7W_m.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BcOlzUwA.js";import"./PreviewCardPopup-jKHlwRBj.js";import"./use-group-length-YL8oUfPm.js";import"./tooltip-core-C762EYpp.js";import"./dialog-core-CVQGHenC.js";/* empty css                            */import"./dialog-C9CMUb1V.js";import"./overlay-dialog-C-NgP0KO.js";import"./AlertDialogTrigger-H3HUClE6.js";import"./DialogTrigger-DEHJhpjW.js";import"./DialogRoot-C4hd3h-_.js";import"./x-oZaE4Y8G.js";import"./useTranslation-Clinlfny.js";import"./DocumentTypeBadge-CGdEnrqC.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},st={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
