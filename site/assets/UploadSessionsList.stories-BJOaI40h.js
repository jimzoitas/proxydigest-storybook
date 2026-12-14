import{i as o}from"./iframe-cUeDJAr2.js";import{H as B}from"./store-Bbk0o-dD.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-woylyQVF.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CFTShGO1.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C1EQn6xM.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-3RbKs2wL.js";import"./createLucideIcon-DCsXxUry.js";import"./scale-D6uK9lzj.js";import"./flask-conical-Bdu18CU4.js";import"./square-pen-AKFB_sQ-.js";import"./index-BaUW4kHG.js";import"./index-UQslKhgj.js";import"./index-BG32Knqh.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-BB7pGImu.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Y70U-CMB.js";import"./useRender-CxL-d4V7.js";import"./useRenderElement-DNbPAAoI.js";import"./Indicator-BbYi3nk6.js";import"./cn-a2cGjBH1.js";import"./Button-Dfw5bQCY.js";import"./useButton-30pBve5G.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9rIukrrn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BmsJM-Vn.js";import"./Typography-CSs9E6qb.js";import"./tooltip-CUWAtxFz.js";/* empty css                 */import"./overlay-anchored-DPXtjqG5.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-DtrANTTz.js";import"./ReactStore-dSll8RvR.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B_gu3GQp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C_sFRVaS.js";import"./with-selector-CE_dftTa.js";import"./FloatingRootStore-CPkGuuNc.js";import"./useOpenChangeComplete-B-S_ik-r.js";import"./useAnimationFrame-D-Ebw1lw.js";import"./useOnMount-D4k0xYOx.js";import"./useTimeout-DexAlhkd.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BjoSMSyW.js";import"./store-C3GQbM0i.js";import"./useValueAsRef-B6OAFcUn.js";import"./useBaseUiId-DQRWrl4_.js";import"./safePolygon-CYnsCWJI.js";import"./useFocus-5l3zUP2a.js";import"./usePopupHandleStore-BGwXFo5L.js";import"./FloatingPortalLite-B_b8JIPy.js";import"./usePositioner-Df8_mUkM.js";import"./DirectionContext-DHzQF5c-.js";import"./as-child-button-DBIgWdsV.js";import"./overlay-events-IBEdX7F4.js";/* empty css                            */import"./PopoverPopup-Bwudxwyb.js";import"./useTriggerFocusGuards-BNcXYlnn.js";import"./useOpenInteractionType-Dul1TFiM.js";import"./useValueChanged-CH_4Av-C.js";import"./inertValue-Bx39I5HF.js";import"./useTriggerSwitchTransition-BNygYUuC.js";import"./useAnchoredPopupScrollLock-DJYLQ-cl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bc7MKHk1.js";import"./PreviewCardPopup-DcUaY3xP.js";import"./use-group-length-DSjnfHPl.js";import"./tooltip-core-BafA2kAb.js";import"./dialog-core-C4qMlsJD.js";/* empty css                            */import"./dialog-C2Dm7j-Z.js";import"./overlay-dialog-CumrJMHc.js";import"./AlertDialogTrigger-CbtRY1cQ.js";import"./DialogTrigger-CdlEHtIP.js";import"./DialogRoot-BFIgjCdO.js";import"./x-gfPbdyGl.js";import"./useTranslation-CAS4HJXs.js";import"./DocumentTypeBadge-B9ryd9nm.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},st={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
