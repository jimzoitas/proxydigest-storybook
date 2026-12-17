import{i as o}from"./iframe-BD2waNhn.js";import{H as B}from"./store-BPX0w-GB.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-Be2tAO-Q.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CGoQXMw2.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D777qOpF.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DLIQCZEP.js";import"./createLucideIcon-PwXM0laG.js";import"./scale-CEhOHa77.js";import"./flask-conical-D9Ezf3_g.js";import"./square-pen-CRf0VQTF.js";import"./index-CGAB7y6T.js";import"./index-B-BrVufA.js";import"./index-2jjsVgm-.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-sQvSCoI3.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DXtHpjSk.js";import"./useRender-d2jbbT91.js";import"./useRenderElement--alhCZoI.js";import"./Indicator-BB8yPyNY.js";import"./cn-a2cGjBH1.js";import"./Button-ChaSppOF.js";import"./useButton-PN3D1Buh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C9C7UpMD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Ds-LCrPr.js";import"./Typography-l6jtwyOG.js";import"./tooltip-B2Y9-9sa.js";/* empty css                 */import"./overlay-anchored-VUYOKXst.js";import"./numeric-defaults-C4vUe1JI.js";import"./TooltipProvider-45sSzw6o.js";import"./ReactStore-Ct5ltOk5.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-3SJbOl0o.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CEcGk5rx.js";import"./with-selector-CcFHducS.js";import"./FloatingRootStore-CShdPg6L.js";import"./useOpenChangeComplete-BtHbyXY6.js";import"./useAnimationFrame-wXGdSPdm.js";import"./useOnMount-iKa73IdU.js";import"./useTimeout-BD5VG56h.js";import"./useTransitionStatus-BaSC4M8s.js";import"./store-8KTvJWRm.js";import"./useValueAsRef-Bfi5QjcZ.js";import"./useBaseUiId-DTlDAW_s.js";import"./safePolygon-yXvJXQSi.js";import"./useFocus-CYM-h7oz.js";import"./usePopupHandleStore-C-t9O60c.js";import"./FloatingPortalLite-hhqiQbwy.js";import"./usePositioner-CD4wEun3.js";import"./DirectionContext-D4Hxc89L.js";import"./as-child-button-D-I2Jm2X.js";import"./overlay-events-CX-2YK8d.js";/* empty css                            */import"./PopoverPopup-CLBj1bEr.js";import"./useTriggerFocusGuards-j_n4Dn9N.js";import"./useOpenInteractionType-Be2FyD-c.js";import"./useValueChanged-DRBKmUq5.js";import"./inertValue-D1df8QvR.js";import"./useTriggerSwitchTransition-Bg4dPCGG.js";import"./useAnchoredPopupScrollLock-DZj40iCy.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-RkxAd-V9.js";import"./PreviewCardPopup-DMV7vGlA.js";import"./use-group-length-CipufP9c.js";import"./tooltip-core-M0sTlA5a.js";import"./dialog-core-DnMxt-tg.js";/* empty css                            */import"./dialog-CyiRYD6_.js";import"./overlay-dialog-CQgw4HwT.js";import"./AlertDialogTrigger-BbC-fraA.js";import"./DialogTrigger-D6B6ooNG.js";import"./DialogRoot-BeGWJBBU.js";import"./x-BJE2l3q8.js";import"./useTranslation-BVTegaNH.js";import"./DocumentTypeBadge-Sh1oITdM.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
