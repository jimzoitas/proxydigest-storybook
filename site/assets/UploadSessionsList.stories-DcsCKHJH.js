import{i as o}from"./iframe-BuBpzDvS.js";import{G as B}from"./store-lzClgZrl.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-CbTBnxkk.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DyLqZDdx.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-H3yFCdBU.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DZfF2Q6b.js";import"./createLucideIcon-BZ7_jfIq.js";import"./scale-BXZ3W8xn.js";import"./flask-conical-sjqkCDwB.js";import"./square-pen-Be6_XkUH.js";import"./index-DuA7I6f6.js";import"./index-D0K21GVz.js";import"./index-CTfe6G0m.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-CI88TuM7.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DSTO960Y.js";import"./useRender-Q6eYJPtB.js";import"./useRenderElement-C2WvAVnQ.js";import"./Indicator-CVqaJulB.js";import"./cn-a2cGjBH1.js";import"./Button-C4yS4Pq8.js";import"./useButton-u-_sfZP0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DXPn9dMp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BHOYx7n-.js";import"./Typography-DjW-qTMN.js";import"./tooltip-BvzMNTW_.js";/* empty css                 */import"./overlay-anchored-Cc5PLj-n.js";import"./numeric-defaults-sbxQajHi.js";import"./TooltipProvider-BSI4x0Q3.js";import"./ReactStore-N_lIcZ-s.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D_7mQDEo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Chd-2thY.js";import"./with-selector-BR3WmcgA.js";import"./FloatingRootStore-C9FBYVkv.js";import"./useOpenChangeComplete-FDHkp7QX.js";import"./useAnimationFrame-LQxPm92K.js";import"./useOnMount-DKZVvW9H.js";import"./useTimeout-AcloYaQt.js";import"./useTransitionStatus-KCRSJOyL.js";import"./store-DVP3lozj.js";import"./useValueAsRef-D_JVqE7y.js";import"./useBaseUiId-Dimhuu4E.js";import"./safePolygon-n2u5Js8_.js";import"./useFocus-CFEu7HIJ.js";import"./usePopupHandleStore-C4Kdi5-w.js";import"./FloatingPortalLite-DPinHuTs.js";import"./usePositioner-CM3p_3WY.js";import"./DirectionContext-DU6JF2QK.js";import"./as-child-button-DddG5qq9.js";import"./overlay-events-DTFhvKZO.js";/* empty css                            */import"./PopoverPopup-CApspqaZ.js";import"./useTriggerFocusGuards-CHNcGK8P.js";import"./useOpenInteractionType-Ca1nZG78.js";import"./useValueChanged-BbuOe7Cs.js";import"./inertValue-BC3MRRHz.js";import"./useTriggerSwitchTransition-Dp4upla0.js";import"./useAnchoredPopupScrollLock-CRvlrWsS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DPERS-JZ.js";import"./PreviewCardPopup-CV2Dt-Cf.js";import"./use-group-length-Bd_xxf5e.js";import"./tooltip-core-e2Kr1WGn.js";import"./dialog-core-Bh2EcNZ-.js";/* empty css                            */import"./dialog-BJHejpFo.js";import"./overlay-dialog-BW0dMoKm.js";import"./AlertDialogTrigger-oal1l9sa.js";import"./DialogTrigger-Bd00zhqz.js";import"./DialogRoot-9jJdnaT-.js";import"./x-Dli3MN0U.js";import"./useTranslation-SsWX9DAo.js";import"./DocumentTypeBadge-BHwerw_Y.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
