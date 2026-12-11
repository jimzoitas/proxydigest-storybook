import{i as o}from"./iframe-zfeMCeQO.js";import{F as B}from"./store-Bo_-py5W.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-agEzcsY3.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DZ4u1jVY.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CYTR785n.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C9PZTKXn.js";import"./createLucideIcon-LTe-CWuo.js";import"./scale-BiABqcH2.js";import"./flask-conical-CypM2Ipy.js";import"./square-pen-ZZep9I57.js";import"./index-BnRjwGKs.js";import"./index-DQ7cSNtn.js";import"./index-DgfIOGks.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";/* empty css                        */import"./button-CzpKqr-9.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C00xcRTG.js";import"./useRender-DSUT71JG.js";import"./useRenderElement-B6WIWWUA.js";import"./Indicator-CP6GSsak.js";import"./cn-a2cGjBH1.js";import"./Button-Ds7GrcJ-.js";import"./useButton-CaWK90hu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-lsIT1VoJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DIB4jhkl.js";import"./Typography-Bun2mxUR.js";import"./tooltip-Dflf70jy.js";/* empty css                 */import"./overlay-anchored-DiiZpOFy.js";import"./numeric-defaults-ob1_9KxY.js";import"./TooltipProvider-DiRZMaQ0.js";import"./ReactStore-CINsi6-p.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B5PhrFQh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DcJZltjV.js";import"./with-selector-C6bsjJA2.js";import"./FloatingRootStore-DAwZeNL5.js";import"./useOpenChangeComplete-C7-6S9NG.js";import"./useAnimationFrame-C2KrDMnx.js";import"./useOnMount-CDOjrfi0.js";import"./useTimeout-DBmYEyHS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DV1Gu-C7.js";import"./store-D8pH9lMn.js";import"./useValueAsRef-75i4NIWf.js";import"./useBaseUiId-0ZuXUbBo.js";import"./safePolygon-aKhQaV3J.js";import"./useFocus-Csm6JID8.js";import"./usePopupHandleStore-DNWHSuEt.js";import"./FloatingPortalLite-Ch97PvFl.js";import"./usePositioner-Df7FwWqt.js";import"./DirectionContext-BPYVrXcp.js";import"./as-child-button-DZaFIqKt.js";import"./overlay-events-DgOnciFZ.js";/* empty css                            */import"./PopoverPopup-BGSPjDzV.js";import"./useTriggerFocusGuards-DLTN-O4E.js";import"./useOpenInteractionType-r3akDqz5.js";import"./useValueChanged-Cgv0m62H.js";import"./inertValue-C3XFVP4-.js";import"./useTriggerSwitchTransition-D31aLGWX.js";import"./useAnchoredPopupScrollLock-S9Fja9QF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BKHwi59G.js";import"./PreviewCardPopup-BJfITki9.js";import"./use-group-length-A2vxOMeF.js";import"./tooltip-core-B-5JuxcG.js";import"./dialog-core-Dwlkkuzu.js";/* empty css                            */import"./dialog-CJk32rJt.js";import"./overlay-dialog-DCl3_Fyo.js";import"./AlertDialogTrigger-D_8ywFqf.js";import"./DialogTrigger-Bf1504C-.js";import"./DialogRoot-CHpDfDve.js";import"./x-ClSZl0Qe.js";import"./useTranslation-u_CTluFY.js";import"./DocumentTypeBadge-DYta4ViM.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},st={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
