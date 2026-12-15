import{i as o}from"./iframe-DPQBYHbS.js";import{H as B}from"./store-k3MF-yda.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-C4nk4coG.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-qhVOfkb6.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-5XPm5usM.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-ux4sm9Fu.js";import"./createLucideIcon-C57e4lWF.js";import"./scale-z6P33UiR.js";import"./flask-conical-1JWWgoaN.js";import"./square-pen-B7QBPpk1.js";import"./index-BUIuhi0E.js";import"./index-DqjgsOZ5.js";import"./index-BXwVUhMj.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-uf4HFxZF.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C6zjB93T.js";import"./useRender-D3cwkaeR.js";import"./useRenderElement-qZWeweWk.js";import"./Indicator-dszcsP0G.js";import"./cn-a2cGjBH1.js";import"./Button-0T4sRzOK.js";import"./useButton-MxsuoZcf.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D322mWzZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C_pw7FGh.js";import"./Typography-C2RoKKTC.js";import"./tooltip-OxGAM-we.js";/* empty css                 */import"./overlay-anchored-DF307_MO.js";import"./numeric-defaults-BeRM348_.js";import"./TooltipProvider-CCiW8D64.js";import"./ReactStore-gcuiBSpP.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DDHw2apc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cr9sL6qu.js";import"./with-selector-DZhe0Sid.js";import"./FloatingRootStore-D1idC2ml.js";import"./useOpenChangeComplete-CmvsLXTW.js";import"./useAnimationFrame-wjsbGGwh.js";import"./useOnMount-BEW4WygX.js";import"./useTimeout-CCs1BOoq.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CRt7gWQj.js";import"./store-D0vkS8d2.js";import"./useValueAsRef-DyCRRm18.js";import"./useBaseUiId-rGMvcBCx.js";import"./safePolygon-DK0Oaj4M.js";import"./useFocus-CUoReag_.js";import"./usePopupHandleStore-4SqmwM2W.js";import"./FloatingPortalLite-DAmhtDjD.js";import"./usePositioner-ESg4d9HL.js";import"./DirectionContext-DK6fXPio.js";import"./as-child-button-CIZP673z.js";import"./overlay-events-sOUeP5Nf.js";/* empty css                            */import"./PopoverPopup-CTU6p0kT.js";import"./useTriggerFocusGuards-BOz5I_K-.js";import"./useOpenInteractionType-B2xHwNd1.js";import"./useValueChanged-Cb_wXTrx.js";import"./inertValue-DwC0a_SH.js";import"./useTriggerSwitchTransition-DIkVRxnh.js";import"./useAnchoredPopupScrollLock-DqEn3KRR.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-b6EqxUjk.js";import"./PreviewCardPopup-CH4LWQpu.js";import"./use-group-length-BfrcpaLC.js";import"./tooltip-core-CY34Cr5k.js";import"./dialog-core-CA_vYHxW.js";/* empty css                            */import"./dialog-Dt8YtmaA.js";import"./overlay-dialog-Dbo734XG.js";import"./AlertDialogTrigger-fLtSFaM-.js";import"./DialogTrigger-CwZ43_mO.js";import"./DialogRoot-CTLdQS6L.js";import"./x-DTczj3Od.js";import"./useTranslation-C4Iz2PKQ.js";import"./DocumentTypeBadge-BfD4W8c7.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},st={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
