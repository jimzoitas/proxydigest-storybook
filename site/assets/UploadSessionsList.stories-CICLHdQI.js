import{i as o}from"./iframe-DLNFL_o8.js";import{F as B}from"./store-oUM-hspS.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList--uy75ipX.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DuBUz9Gk.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BHPUDnTo.js";import"./schemas-C5jySIcZ.js";import"./scale-BfX9ZIY3.js";import"./createLucideIcon-Hj_18kPi.js";import"./flask-conical-Uz1kyqFv.js";import"./square-pen-qzOwjlT0.js";import"./index-QkByH3iZ.js";import"./index-D2Kc0C8N.js";import"./index-DP-Dpp26.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";/* empty css                        */import"./button-Bk-Jk3T9.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-0I2QiHkm.js";import"./useRender-ClNN4CTJ.js";import"./useRenderElement-DQHwk9OL.js";import"./Indicator-5JH709Kl.js";import"./cn-a2cGjBH1.js";import"./Button-Zfity1S6.js";import"./useButton-pbsDKlJO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DylZTG0L.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Be7EBphC.js";import"./Typography-DUzobYNs.js";import"./tooltip-DRGycZHM.js";/* empty css                 */import"./overlay-anchored-CujBXqY3.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-BrxajKYE.js";import"./ReactStore-BaGh-yO_.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dy-t-7AA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DIYuifnq.js";import"./with-selector-ChBtnuEC.js";import"./FloatingRootStore-BcdvgP0Z.js";import"./useOpenChangeComplete-DqlFH3FD.js";import"./useAnimationFrame-CYZe-dlQ.js";import"./useOnMount-CXxKKdZd.js";import"./useTimeout-ClTxbQpQ.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BV5IGC-x.js";import"./store-h6NNQ3sq.js";import"./useValueAsRef-Xl_eab5f.js";import"./useBaseUiId-Cseqhopy.js";import"./safePolygon-CeF4sa6r.js";import"./useFocus-BfGVM356.js";import"./usePopupHandleStore-BbQPrRJZ.js";import"./FloatingPortalLite-DPdffMOn.js";import"./usePositioner-e29y-Bip.js";import"./DirectionContext-CEWxU5kL.js";import"./as-child-button-DtCAb3dR.js";import"./overlay-events-CwZ6Erku.js";/* empty css                            */import"./PopoverPopup-C1wcPOks.js";import"./useTriggerFocusGuards-KXJ3HGzp.js";import"./useOpenInteractionType-CDnm5vUD.js";import"./useValueChanged-B-DKwdKg.js";import"./inertValue-DTwiBmmM.js";import"./useTriggerSwitchTransition-CEMvBmq0.js";import"./useAnchoredPopupScrollLock-C9MJ0N2c.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C6J0ilC1.js";import"./PreviewCardPopup-nsHqBFi5.js";import"./use-group-length-Ca0Rsj9E.js";import"./tooltip-core-Q2QzFWfc.js";import"./dialog-core-C7ug5RSs.js";/* empty css                            */import"./dialog-BLvturVT.js";import"./overlay-dialog-Dn1BWtKZ.js";import"./AlertDialogTrigger-C7Ns4q4z.js";import"./DialogTrigger-CWIZ8OZR.js";import"./DialogRoot-WblKGnDD.js";import"./x-C5zrM1Ep.js";import"./useTranslation-ks8a9mu8.js";import"./DocumentTypeBadge-C6yxmt4f.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},it={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};const at=["FailedAndStaleUploads","ActiveUpload"];export{r as ActiveUpload,s as FailedAndStaleUploads,at as __namedExportsOrder,it as default};
