import{i as o}from"./iframe-B0dnxg95.js";import{H as B}from"./store-D48ltecP.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-DDO4pd10.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CO1IjfMR.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Dx73SATa.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C2-QblpE.js";import"./createLucideIcon-CrsPa8Pl.js";import"./scale-XcY4l_ye.js";import"./flask-conical-DVIOLAoN.js";import"./square-pen-u2OPCyYG.js";import"./index-CJ0AXS71.js";import"./index-x5Qij0tS.js";import"./index-7SUBgLoJ.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-CEPx8x9Y.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-dlNF2Vgp.js";import"./useRender-D7GJ-Ukh.js";import"./useRenderElement-Bb3Qg_j3.js";import"./Indicator-DQ5ca-Ri.js";import"./cn-a2cGjBH1.js";import"./Button-BWfApVVf.js";import"./useButton-Djyzxebc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DmjrvSrn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BKrlqUpd.js";import"./Typography-2oWwokOi.js";import"./tooltip-CvBHwC9u.js";/* empty css                 */import"./overlay-anchored-_7bkznzq.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-BacZPPfD.js";import"./ReactStore-wKQq4lmZ.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BC1bOfl3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbP3mqPb.js";import"./with-selector-BzqyR66D.js";import"./FloatingRootStore-DAafvjzp.js";import"./useOpenChangeComplete-T9K1huqN.js";import"./useAnimationFrame-Cog-6ru2.js";import"./useOnMount-CcKmkGRr.js";import"./useTimeout-CNDi_50O.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DMaEG2l5.js";import"./store-DWolEDNL.js";import"./useValueAsRef-bldhe-WH.js";import"./useBaseUiId-DjidA0ov.js";import"./safePolygon-Da-1fpXQ.js";import"./useFocus-jHgCngTI.js";import"./usePopupHandleStore-BCK1EQDH.js";import"./FloatingPortalLite-CJ67jbYD.js";import"./usePositioner-BTLGjbJl.js";import"./DirectionContext-Jsf1sgwQ.js";import"./as-child-button-p-UcbVE6.js";import"./overlay-events-BVXS_hWy.js";/* empty css                            */import"./PopoverPopup-Z4xUOAim.js";import"./useTriggerFocusGuards-Bp-V7DZO.js";import"./useOpenInteractionType-BpxN-5Wa.js";import"./useValueChanged-B6lujmvI.js";import"./inertValue-B4clGGSY.js";import"./useTriggerSwitchTransition-B1gI4X4v.js";import"./useAnchoredPopupScrollLock-qCuLuYiD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-U2Wp2pKe.js";import"./PreviewCardPopup-DabrEIT4.js";import"./use-group-length-B_8g1a2F.js";import"./tooltip-core-CYLK55AN.js";import"./dialog-core-DGTvVLP-.js";/* empty css                            */import"./dialog-B5-J0V8G.js";import"./overlay-dialog-C26jlNic.js";import"./AlertDialogTrigger-ChnagpKJ.js";import"./DialogTrigger-C-WQP151.js";import"./DialogRoot-quFiBpaR.js";import"./x-CXZrWIWl.js";import"./useTranslation-B8zoky_E.js";import"./DocumentTypeBadge-BfyoSY2i.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},st={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
