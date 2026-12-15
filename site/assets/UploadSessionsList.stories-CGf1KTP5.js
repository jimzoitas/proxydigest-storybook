import{i as o}from"./iframe-C9cf-w0u.js";import{H as B}from"./store-CP3q9RYz.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-CgobHlz7.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-COIBQ3rx.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-ehgglXn3.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Dt8Bv4w5.js";import"./createLucideIcon-DY0u1_Rk.js";import"./scale-D2MH5Aw5.js";import"./flask-conical-D8HNMdqS.js";import"./square-pen-D2vrEhuP.js";import"./index-D5uRsrrx.js";import"./index-DCWpSku4.js";import"./index-y1qCSHn0.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-CQ63KTFi.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B_DAoVMs.js";import"./useRender-yNoMn6AN.js";import"./useRenderElement-Zvaqxior.js";import"./Indicator-CItzkBsO.js";import"./cn-a2cGjBH1.js";import"./Button-CLdYgmad.js";import"./useButton-PoXV5sUx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CRSTQx_I.js";import"./Typography-C3oGslVN.js";import"./tooltip-ClS9f0rr.js";/* empty css                 */import"./overlay-anchored-DzqSlQdA.js";import"./numeric-defaults-C7jthEVo.js";import"./TooltipProvider-BiZMVB8Z.js";import"./ReactStore-B-XB5TZ-.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B9khEa39.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DVxLxI68.js";import"./with-selector-BcQO5I4c.js";import"./FloatingRootStore-DA4j6IZu.js";import"./useOpenChangeComplete-Dot0EBjZ.js";import"./useAnimationFrame-CfKrdLZm.js";import"./useOnMount-Doidugi8.js";import"./useTimeout-p4W3nE0m.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DqqbQNdN.js";import"./store-G_Cd1I7x.js";import"./useValueAsRef-BvJk970x.js";import"./useBaseUiId-CIt-yzM5.js";import"./safePolygon-CI9jh4Qo.js";import"./useFocus-BW8Ni4bL.js";import"./usePopupHandleStore-CHHfOHM0.js";import"./FloatingPortalLite-TarZojBY.js";import"./usePositioner-Cqq7RkNY.js";import"./DirectionContext-C322lPPs.js";import"./as-child-button-CYyweNof.js";import"./overlay-events-DcmF_br9.js";/* empty css                            */import"./PopoverPopup-InSSmeGe.js";import"./useTriggerFocusGuards-CR4KkgSs.js";import"./useOpenInteractionType-CuYylkTt.js";import"./useValueChanged-CNNkQZ8d.js";import"./inertValue-sY_AGGYa.js";import"./useTriggerSwitchTransition-OtcxEoIa.js";import"./useAnchoredPopupScrollLock-Cbp0URBG.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-doA_nveq.js";import"./PreviewCardPopup-3vIVPo14.js";import"./use-group-length-Cxc-4BLF.js";import"./tooltip-core-D7p3KwU-.js";import"./dialog-core-lLC8Yzmf.js";/* empty css                            */import"./dialog-C5PB4-5E.js";import"./overlay-dialog-BJBQcV93.js";import"./AlertDialogTrigger-D_UVcgXM.js";import"./DialogTrigger-C7a0JBeC.js";import"./DialogRoot-i9Ofrv59.js";import"./x-5zXHu5Rg.js";import"./useTranslation-Ci4CigWo.js";import"./DocumentTypeBadge-BybWgB2q.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},st={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
