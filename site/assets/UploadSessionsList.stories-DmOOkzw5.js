import{i as o}from"./iframe-DcPVRLWG.js";import{F as B}from"./store-CttET2Lw.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-BwePrWvR.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BFxHedQ_.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-9UBz67fk.js";import"./schemas-CZ5Z7o0w.js";import"./scale-tjhacgM7.js";import"./createLucideIcon-KKRSwvXJ.js";import"./flask-conical-C1foz_IP.js";import"./square-pen-DgAHRCOD.js";import"./index-DzwMD8L5.js";import"./index-oRPpOSet.js";import"./index-CxcTo7k2.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";/* empty css                        */import"./button-DqdCBH9J.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Do7JIufJ.js";import"./useRender-BFlx-M0E.js";import"./useRenderElement-Baj7A0pb.js";import"./Indicator-3pBzqCow.js";import"./cn-a2cGjBH1.js";import"./Button-CNtyPkBJ.js";import"./useButton-DsWEQIJG.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DFR3iL9d.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-k1fhymLJ.js";import"./Typography-CGKSRBVJ.js";import"./tooltip-DxOz8bYr.js";/* empty css                 */import"./overlay-anchored-DRx1VXBE.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-jq8su1Qo.js";import"./ReactStore-CYMdD0fB.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CeM8lilA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CggajhVj.js";import"./with-selector-jyuf6-Fm.js";import"./FloatingRootStore-BXbvlzAR.js";import"./useOpenChangeComplete-pGQVvX9R.js";import"./useAnimationFrame-Cun99bIU.js";import"./useOnMount-DML1pOTm.js";import"./useTimeout-DXgMq4XY.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C5Q1yv0C.js";import"./store-BiUkNWLf.js";import"./useValueAsRef-BciXDpMY.js";import"./useBaseUiId-DCqOlR3G.js";import"./safePolygon-BYyKYhw3.js";import"./useFocus-3pnslwY0.js";import"./usePopupHandleStore-X3Ghh_EK.js";import"./FloatingPortalLite-CUB-YLZP.js";import"./usePositioner-C79yHmbp.js";import"./DirectionContext-Dy8AeHa4.js";import"./as-child-button-BUPgRLAe.js";import"./overlay-events-BVDdIlKk.js";/* empty css                            */import"./PopoverPopup-owxNfMzx.js";import"./useTriggerFocusGuards-ikjPkeQL.js";import"./useOpenInteractionType-Cyp8fYRy.js";import"./useValueChanged-BSpjO7-X.js";import"./inertValue-CXH197JU.js";import"./useTriggerSwitchTransition-BdzUUHeN.js";import"./useAnchoredPopupScrollLock-BH04mKe9.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B_AXxVbg.js";import"./PreviewCardPopup-B8UbpgJW.js";import"./use-group-length-OoytbTsn.js";import"./tooltip-core-C__uEBKT.js";import"./dialog-core-BSpFVZ_G.js";/* empty css                            */import"./dialog-vM8P8f8V.js";import"./overlay-dialog-BoHTc4Oi.js";import"./AlertDialogTrigger-D_T5HYwP.js";import"./DialogTrigger-C_HmVb7u.js";import"./DialogRoot-DsQXz7WI.js";import"./x-CTNNoA2C.js";import"./useTranslation-jubcTiBO.js";import"./DocumentTypeBadge-prjksQAh.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},it={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
