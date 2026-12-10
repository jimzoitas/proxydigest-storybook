import{i as o}from"./iframe-B8jzEEzP.js";import{F as B}from"./store-C2oTPfWO.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-DM0_4t7Y.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-ATigjXGP.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BJOspmwV.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DVQmDtUH.js";import"./createLucideIcon-Br48GKQ4.js";import"./scale-BI2UbTfY.js";import"./flask-conical-BFn_u58R.js";import"./square-pen-Ci1l0qRp.js";import"./index-EZbIGHBi.js";import"./index-CejId_kJ.js";import"./index-CIWUis4P.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";/* empty css                        */import"./button-B3VuzcSk.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CZWqqHyL.js";import"./useRender-Bo8AHMLe.js";import"./useRenderElement-QMcY6A5A.js";import"./Indicator-C0RUzos6.js";import"./cn-a2cGjBH1.js";import"./Button-GZEhTCyI.js";import"./useButton-CIQIUuJy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DP8rCvI3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CgZY5l7m.js";import"./Typography-BKFD7jwf.js";import"./tooltip-CfLhHFMv.js";/* empty css                 */import"./overlay-anchored-DAbBL36S.js";import"./numeric-defaults-CEb0hA8-.js";import"./TooltipProvider-B0UlEd7j.js";import"./ReactStore-DLIC2IOd.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C9JTGsHr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BBcmYiMU.js";import"./with-selector-BUXQ-0EO.js";import"./FloatingRootStore-C6vwVA4m.js";import"./useOpenChangeComplete-D2qjDoOM.js";import"./useAnimationFrame-B8YxL7sD.js";import"./useOnMount-DvFn4yYb.js";import"./useTimeout-By9DTCiv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DmmDBWVP.js";import"./store-BSVduPqv.js";import"./useValueAsRef-DgNcL15k.js";import"./useBaseUiId-vfe6kHmP.js";import"./safePolygon-DW7PA3e6.js";import"./useFocus-BNPKCXtV.js";import"./usePopupHandleStore-DMuh8Uu0.js";import"./FloatingPortalLite-Do2padwe.js";import"./usePositioner-C28iCmjI.js";import"./DirectionContext-CBrjYQSS.js";import"./as-child-button-CoyLrjhz.js";import"./overlay-events-Dvn6vDU7.js";/* empty css                            */import"./PopoverPopup-l5W85JbO.js";import"./useTriggerFocusGuards-DK1UZUY0.js";import"./useOpenInteractionType-DVTXAM-X.js";import"./useValueChanged-h-cXGPMK.js";import"./inertValue-PvHm3CxS.js";import"./useTriggerSwitchTransition-DTVdKJYb.js";import"./useAnchoredPopupScrollLock-C_ScIf-_.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-EK8DYDBW.js";import"./PreviewCardPopup-BrlknvXR.js";import"./use-group-length-vxG9nSw0.js";import"./tooltip-core-D75dGdZF.js";import"./dialog-core-CuPToGKT.js";/* empty css                            */import"./dialog-DSIoTd3D.js";import"./overlay-dialog-BCfBB4ft.js";import"./AlertDialogTrigger-Bz-4fWPD.js";import"./DialogTrigger-CSJEgRBn.js";import"./DialogRoot-BrFBLt6w.js";import"./x-CchfEDtt.js";import"./useTranslation-tvnikKBf.js";import"./DocumentTypeBadge-B-qTrMwb.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},st={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
