import{i as o}from"./iframe-CSwKCiWt.js";import{H as B}from"./store-B-Tc_oeX.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-DIT7QvNY.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-B4eR2w2E.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Dq5mYixt.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BEbV7TvT.js";import"./createLucideIcon-BZC9mEID.js";import"./scale-Ctk3e7bE.js";import"./flask-conical-BGTJLSVu.js";import"./square-pen-D60zxd4R.js";import"./index-Df_tzK4w.js";import"./index-DH6ral8c.js";import"./index-DkKPD0Qc.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-4EPexUOk.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DRVc6_wo.js";import"./useRender-s_W4wpPB.js";import"./useRenderElement-kaOlvAuP.js";import"./Indicator-C7IwzMrO.js";import"./cn-a2cGjBH1.js";import"./Button-DVwk6l0-.js";import"./useButton-Dt-HHOtk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B70VYaf3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DsPy03Kv.js";import"./Typography-GTzEYapO.js";import"./tooltip-DyMTG9ON.js";/* empty css                 */import"./overlay-anchored-C87AKvhu.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-Dz88gdsC.js";import"./ReactStore-D0Jn7Jj9.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bq_EJ1Po.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-zl6JG1AP.js";import"./with-selector-21yrGHp_.js";import"./FloatingRootStore-DD-hDvLi.js";import"./useOpenChangeComplete-D_4hoioE.js";import"./useAnimationFrame-B7hURQGq.js";import"./useOnMount-CcmD3yUM.js";import"./useTimeout-BnTMAoa1.js";import"./useTransitionStatus-6lOLz1jz.js";import"./store-B4TRBeOG.js";import"./useValueAsRef-DL5quo_L.js";import"./useBaseUiId-DqpV9yvE.js";import"./safePolygon-Ce55h_tB.js";import"./useFocus-Ccisrb92.js";import"./usePopupHandleStore-DeBamNjF.js";import"./FloatingPortalLite-C9n4Y8ae.js";import"./usePositioner-BU9IMmTE.js";import"./DirectionContext-DQIb4_vh.js";import"./as-child-button-BI_bb3jP.js";import"./overlay-events-BCYgYueL.js";/* empty css                            */import"./PopoverPopup-nqciPSlk.js";import"./useTriggerFocusGuards-BxE1dL5D.js";import"./useOpenInteractionType-Bkob4PZY.js";import"./useValueChanged-CAb8i_Up.js";import"./inertValue-DppvVQVl.js";import"./useTriggerSwitchTransition-B14HcAuI.js";import"./useAnchoredPopupScrollLock-BCKxW6Ur.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DKE3qUU1.js";import"./PreviewCardPopup-uEqvltQB.js";import"./use-group-length-CxVXp8Md.js";import"./tooltip-core-mKGs54bZ.js";import"./dialog-core-DvufD-5N.js";/* empty css                            */import"./dialog-XVP8QUew.js";import"./overlay-dialog-CUCFVmnZ.js";import"./AlertDialogTrigger-C_fNHBpE.js";import"./DialogTrigger-zrNUcoHn.js";import"./DialogRoot-HtejG1iA.js";import"./x-BiE8t_tc.js";import"./useTranslation-CLMz5yAZ.js";import"./DocumentTypeBadge-2qSj5uoc.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
