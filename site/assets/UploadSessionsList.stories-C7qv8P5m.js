import{i as o}from"./iframe-D5_-_7b-.js";import{F as B}from"./store-CHj9aozr.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-BlaTewRO.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BdMCtwWn.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-DXW96JX2.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bp46xeYM.js";import"./createLucideIcon-DnJSehmv.js";import"./scale-e6PGT0sn.js";import"./flask-conical-Px_H1bua.js";import"./square-pen-BgGOm4L3.js";import"./index-CVOS4rCx.js";import"./index-j_raf0my.js";import"./index-Cg44na39.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";/* empty css                        */import"./button-B-1Y6ZFU.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Dql3YBFn.js";import"./useRender-BjZLshrO.js";import"./useRenderElement-DizQH-lk.js";import"./Indicator-DFdfAGib.js";import"./cn-a2cGjBH1.js";import"./Button-DtSPK8_9.js";import"./useButton-N2ogYsly.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DW-Qtnzg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C_xMNBxc.js";import"./Typography-BZ6DRdDM.js";import"./tooltip-DwXiU88b.js";/* empty css                 */import"./overlay-anchored-BOaodx3O.js";import"./numeric-defaults-ob1_9KxY.js";import"./TooltipProvider-CjncBO0w.js";import"./ReactStore-BDTZwqMU.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BcpASX9V.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-fRw4DeQi.js";import"./with-selector-DLC24Vbx.js";import"./FloatingRootStore-DOIRT6zv.js";import"./useOpenChangeComplete-B-z6Gomc.js";import"./useAnimationFrame-CAmTLbA9.js";import"./useOnMount-BiORA3HB.js";import"./useTimeout-CtmQKy2y.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cz3AhB68.js";import"./store-B9dN9T5m.js";import"./useValueAsRef-BPmmDdZL.js";import"./useBaseUiId-CAAr7KqR.js";import"./safePolygon-BDDBi4Sz.js";import"./useFocus-BUeUSxEy.js";import"./usePopupHandleStore-DBihsyNl.js";import"./FloatingPortalLite-BBTWPUQP.js";import"./usePositioner-Cr8c7bYn.js";import"./DirectionContext-BYwSUOap.js";import"./as-child-button-CePUMDm1.js";import"./overlay-events-vfO38btz.js";/* empty css                            */import"./PopoverPopup-BemlRi5S.js";import"./useTriggerFocusGuards-Lbowv5wb.js";import"./useOpenInteractionType-DchFalSb.js";import"./useValueChanged-Bi4jDh3J.js";import"./inertValue-DswLe6_6.js";import"./useTriggerSwitchTransition-DLVWkHe0.js";import"./useAnchoredPopupScrollLock-CAwcmW03.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-UiahR-x0.js";import"./PreviewCardPopup-Dd_UA0gO.js";import"./use-group-length-BjgmojyH.js";import"./tooltip-core-IFKqHk0O.js";import"./dialog-core-GsFn1r7Y.js";/* empty css                            */import"./dialog-CsOL3_-H.js";import"./overlay-dialog-BhFm_Bhh.js";import"./AlertDialogTrigger-BCVfUTcn.js";import"./DialogTrigger-CU1Ot4zS.js";import"./DialogRoot-O5fx52bt.js";import"./x-cXOneqUd.js";import"./useTranslation-Cf8GsIiW.js";import"./DocumentTypeBadge-C_iyj0S-.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},st={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
