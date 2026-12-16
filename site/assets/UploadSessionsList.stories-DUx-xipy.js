import{i as o}from"./iframe-IrDTGiWi.js";import{H as B}from"./store-DbUqkjWf.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-B0KjNtUz.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CxnY_FLH.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CI5Z6yCw.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CaG2BVhf.js";import"./createLucideIcon-CDeiKUBa.js";import"./scale-BkwUgPOi.js";import"./flask-conical-Cs8Q-OOm.js";import"./square-pen-DqZby07X.js";import"./index-D3XRwXPw.js";import"./index-CS9r_v_1.js";import"./index-D6et2Ewu.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-CHudvXcI.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DVk4Api8.js";import"./useRender-DPN7cyCy.js";import"./useRenderElement-CPCQbTbF.js";import"./Indicator-BF4n60DR.js";import"./cn-a2cGjBH1.js";import"./Button-BWLdQl3K.js";import"./useButton-CXhKe4zg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-AihMj8VP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B-5C-GSg.js";import"./Typography-zaTf61Lo.js";import"./tooltip-BdaN2Jru.js";/* empty css                 */import"./overlay-anchored-BG0hUrp3.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-BUjVtlIx.js";import"./ReactStore-DYGbkr1B.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-bZI5Q683.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DK07hTNQ.js";import"./with-selector-BAjighfD.js";import"./FloatingRootStore-BBL8cxwe.js";import"./useOpenChangeComplete-Bh1BeCL1.js";import"./useAnimationFrame-DMVsKf-k.js";import"./useOnMount-Dflp9aT-.js";import"./useTimeout-BgI6cLjt.js";import"./useTransitionStatus-BW4SZMFc.js";import"./store-C1iqk8lW.js";import"./useValueAsRef-CX8Ga49Y.js";import"./useBaseUiId-BFHsJs3M.js";import"./safePolygon-znpFOq1d.js";import"./useFocus-ChT9OXDI.js";import"./usePopupHandleStore-DnbHAuSM.js";import"./FloatingPortalLite-BJiu6RnC.js";import"./usePositioner-DywVRy8_.js";import"./DirectionContext-C60_knaI.js";import"./as-child-button-AMzLCYgW.js";import"./overlay-events-CQ7q02wP.js";/* empty css                            */import"./PopoverPopup-DDFBVt3y.js";import"./useTriggerFocusGuards-DyiL0Llu.js";import"./useOpenInteractionType-BM37SVmV.js";import"./useValueChanged-BOG0-026.js";import"./inertValue-BEwELs3w.js";import"./useTriggerSwitchTransition-D2dtmrI1.js";import"./useAnchoredPopupScrollLock-DNqjXG5z.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C5NyGTv8.js";import"./PreviewCardPopup-924Jksgt.js";import"./use-group-length-TqeqneAS.js";import"./tooltip-core-DtWf3m4B.js";import"./dialog-core-CWPAIBdt.js";/* empty css                            */import"./dialog-B5YM6lUV.js";import"./overlay-dialog-BbXHAuF4.js";import"./AlertDialogTrigger-BJIKY65u.js";import"./DialogTrigger-C9QD30d9.js";import"./DialogRoot-IhtgeLtI.js";import"./x-DSRiWklO.js";import"./useTranslation-BgA_nCQG.js";import"./DocumentTypeBadge-CF6RFRVO.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
