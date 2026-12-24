import{i as o}from"./iframe-n_ScVHF3.js";import{G as B}from"./store-xR_5gUqP.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-DIU3VIn-.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BFrjnOL5.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DNGdsqZC.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CfUpguZW.js";import"./createLucideIcon-D1HmzuNl.js";import"./scale-DE4aTpOC.js";import"./flask-conical-rEH8WlMy.js";import"./square-pen-BxOPzuaK.js";import"./index-QGznHoO8.js";import"./index-DD8GbDvT.js";import"./index-DsqXYM8e.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-BV0-3Q2I.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-4DYAcWoG.js";import"./useRender-BZ3-OvAK.js";import"./useRenderElement-C7hcBxpO.js";import"./Indicator-B7FwMLOQ.js";import"./cn-a2cGjBH1.js";import"./Button-DuZvbNUZ.js";import"./useButton-DDFxKfLq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BZKGYXe5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BMU5EpOp.js";import"./Typography-i3GGS_l1.js";import"./tooltip-BcytRwcL.js";/* empty css                 */import"./overlay-anchored-C9ZL9W_n.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-ygT3PXNb.js";import"./ReactStore-Emwdxf2x.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CNCo8mYi.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-De-Ox9GT.js";import"./with-selector-BFSFTC8l.js";import"./FloatingRootStore-Cv85cgfB.js";import"./useOpenChangeComplete-D6-gflYs.js";import"./useAnimationFrame-D4Nu98MX.js";import"./useOnMount-Cw4jf3FR.js";import"./useTimeout-BBcPGpJf.js";import"./useTransitionStatus-q_lChy1m.js";import"./store-C-uiUAqD.js";import"./useValueAsRef-HRq-obav.js";import"./useBaseUiId-Dpnpus15.js";import"./safePolygon-BPzDueYI.js";import"./useFocus-B-_Q8PL8.js";import"./usePopupHandleStore-Dj-ePxuT.js";import"./FloatingPortalLite-CJu7IfXl.js";import"./usePositioner-BcXTW_Yl.js";import"./DirectionContext-IP5nSCl9.js";import"./as-child-button-NOib7ehm.js";import"./overlay-events-dstkmn7W.js";/* empty css                            */import"./PopoverPopup-C5EJwWEh.js";import"./useTriggerFocusGuards-qEAvnnB7.js";import"./useOpenInteractionType-Dx8Q7pf6.js";import"./useValueChanged-BKYJljo9.js";import"./inertValue-BMQK3D6v.js";import"./useTriggerSwitchTransition-D8DVCOUO.js";import"./useAnchoredPopupScrollLock-BoyVnyAk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CNFrXcR5.js";import"./PreviewCardPopup-CEy6Vk43.js";import"./use-group-length-COr15W1t.js";import"./tooltip-core-NC84e4Ur.js";import"./dialog-core-COm_HSyb.js";/* empty css                            */import"./dialog-BTXq7Nal.js";import"./overlay-dialog-DpjznPPt.js";import"./AlertDialogTrigger-B7bVmUu-.js";import"./DialogTrigger-lVxLU_6e.js";import"./DialogRoot-Cw95yEi-.js";import"./x-BSDMqESt.js";import"./useTranslation-DH7P2AVx.js";import"./DocumentTypeBadge-D2G3gVri.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
