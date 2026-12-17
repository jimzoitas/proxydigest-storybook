import{i as o}from"./iframe-Blf-cEp-.js";import{H as B}from"./store-CuLRwroC.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-i4AuRoht.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-vlQi9XmD.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-C7jn4jgh.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Dr2D221M.js";import"./createLucideIcon-5dgP6OuR.js";import"./scale-dVoRBz5n.js";import"./flask-conical-BNjuefEC.js";import"./square-pen-DP930ahX.js";import"./index-Bbg_dGkF.js";import"./index-JBymQhh4.js";import"./index-DqamgHyc.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-C-6Rp4IT.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CfSgMZzs.js";import"./useRender-CE8ZORXh.js";import"./useRenderElement-CQd3PZbv.js";import"./Indicator-NCe8WeTw.js";import"./cn-a2cGjBH1.js";import"./Button-DXZzjlQI.js";import"./useButton-CCJSIU5B.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CwJrE09h.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Ci7V4FIY.js";import"./Typography-Ce-vBA1W.js";import"./tooltip-Tw_fz2Df.js";/* empty css                 */import"./overlay-anchored-vf7tCROp.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-Cw0V9ocF.js";import"./ReactStore-XSHAMq9d.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CR61N-gO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BOHIkS-p.js";import"./with-selector-bf6RWJFN.js";import"./FloatingRootStore-DRphEEWf.js";import"./useOpenChangeComplete-BGYdVCkW.js";import"./useAnimationFrame-q9AP3YRu.js";import"./useOnMount-C5xyuiY5.js";import"./useTimeout-Cwm6XW9G.js";import"./useTransitionStatus-AkBvtA2m.js";import"./store-ugduJlKs.js";import"./useValueAsRef-DJk93XNf.js";import"./useBaseUiId-BaWnTrzW.js";import"./safePolygon-3YVxjLYD.js";import"./useFocus-BcXkcGc8.js";import"./usePopupHandleStore-yJLk-NZ7.js";import"./FloatingPortalLite-CxqWKoHH.js";import"./usePositioner-Bqo68RpP.js";import"./DirectionContext-Cncw-KbL.js";import"./as-child-button-CfNiv5I8.js";import"./overlay-events-CcP95SN8.js";/* empty css                            */import"./PopoverPopup-Bv7Kqldw.js";import"./useTriggerFocusGuards-S1FbjzzD.js";import"./useOpenInteractionType-NQ3p7KY2.js";import"./useValueChanged-C1qhQNW9.js";import"./inertValue-Su958yIv.js";import"./useTriggerSwitchTransition-C1og-MK0.js";import"./useAnchoredPopupScrollLock-8TlPz8WF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CHRtuMWW.js";import"./PreviewCardPopup-DkAh8Nws.js";import"./use-group-length-DWFx32Wk.js";import"./tooltip-core-DD6Tcses.js";import"./dialog-core-BNZqcdha.js";/* empty css                            */import"./dialog-MOYcf-wS.js";import"./overlay-dialog-Cs39Hj-s.js";import"./AlertDialogTrigger-iqEg-Sqd.js";import"./DialogTrigger-B5GMTNQn.js";import"./DialogRoot-oB9Rjn4y.js";import"./x-BYEDN4yQ.js";import"./useTranslation-CjoAHMlG.js";import"./DocumentTypeBadge-B5xsnY00.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
