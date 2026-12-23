import{i as o}from"./iframe-K1R4CZVx.js";import{G as B}from"./store-BLdNri_T.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-DNJbJCFc.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DaIlAeFp.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Cu1iVjB6.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DvA0H1TF.js";import"./createLucideIcon-DRdgpoQP.js";import"./scale-CaYw3b2_.js";import"./flask-conical-DIR2XGCG.js";import"./square-pen-Dvnjo5pE.js";import"./index-BE_x31_X.js";import"./index-CT-DsFpN.js";import"./index-BoTPHO1j.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-UZHv81v2.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-JIvDKbzA.js";import"./useRender-D6xiNMxE.js";import"./useRenderElement-BopUc8DD.js";import"./Indicator-BSbOZVod.js";import"./cn-a2cGjBH1.js";import"./Button-C7d2TF4Z.js";import"./useButton-BPGCWeRx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Ui0tavza.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-S_WldxT7.js";import"./Typography-C3cS7yWr.js";import"./tooltip-lfFEhDCz.js";/* empty css                 */import"./overlay-anchored-Rfux7jdZ.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-BkWTmBDB.js";import"./ReactStore-s7IYDL4T.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D8LWbB_E.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B1o38HnF.js";import"./with-selector-DoKHu1VW.js";import"./FloatingRootStore-BO5FXFvi.js";import"./useOpenChangeComplete-C4KXyQrK.js";import"./useAnimationFrame-D2IQmd1c.js";import"./useOnMount-BUqiGc4H.js";import"./useTimeout-BP4C7i29.js";import"./useTransitionStatus-DRYyZ2Ur.js";import"./store-DmcBanQr.js";import"./useValueAsRef-Dxr83XH1.js";import"./useBaseUiId-D75qQ82V.js";import"./safePolygon-BskZebMG.js";import"./useFocus-kfjoOp4B.js";import"./usePopupHandleStore-BwcIJwNQ.js";import"./FloatingPortalLite-CnjvBG62.js";import"./usePositioner-CzVWhKvX.js";import"./DirectionContext-DqzhWl7E.js";import"./as-child-button-NJQ5qqy2.js";import"./overlay-events-DFs8v9tP.js";/* empty css                            */import"./PopoverPopup-BdwOkUbG.js";import"./useTriggerFocusGuards-D3iYFLqb.js";import"./useOpenInteractionType-B0GAi7Zl.js";import"./useValueChanged-BcrdzY64.js";import"./inertValue-3rF6Ztgn.js";import"./useTriggerSwitchTransition-Q_8cg3Lr.js";import"./useAnchoredPopupScrollLock-Dy5AfkCK.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CTI7WWQ1.js";import"./PreviewCardPopup-dinPpaHl.js";import"./use-group-length-6QHbYk1r.js";import"./tooltip-core-OYWfCn91.js";import"./dialog-core-CtOaTVm4.js";/* empty css                            */import"./dialog-BSlfZoIN.js";import"./overlay-dialog-Cp57WFnh.js";import"./AlertDialogTrigger-DS9WzkEB.js";import"./DialogTrigger-Cw-KvERa.js";import"./DialogRoot-BwtUAwze.js";import"./x-zBVZhFMx.js";import"./useTranslation-C7A0Txgo.js";import"./DocumentTypeBadge-DVv3XvhM.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
