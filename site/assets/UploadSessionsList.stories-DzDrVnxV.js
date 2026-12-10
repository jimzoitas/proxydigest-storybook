import{i as o}from"./iframe-BOeViK3F.js";import{F as B}from"./store-CsczHd_4.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-DSrVyd2s.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-9XXlYAun.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-D-jsleH9.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BigGu-k8.js";import"./createLucideIcon-CnpZjl7h.js";import"./scale-BatD9kMc.js";import"./flask-conical-BVOcGHe7.js";import"./square-pen-DdOuSmNF.js";import"./index-DnZcrk8g.js";import"./index-EhnpiE3I.js";import"./index-BLA9hec2.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";/* empty css                        */import"./button-CT7844Rp.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Bj95RXaa.js";import"./useRender-DHS8OZvd.js";import"./useRenderElement-CunoHyVm.js";import"./Indicator-BgGh7oT7.js";import"./cn-a2cGjBH1.js";import"./Button-DbLw-6Za.js";import"./useButton-u_f0FtJ1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BWamCV5m.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cs7xFb2i.js";import"./Typography-B6vSFacn.js";import"./tooltip-DFSsSbz1.js";/* empty css                 */import"./overlay-anchored-cijCEVFC.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-zPAvEE7P.js";import"./ReactStore-D_vRC_4r.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DJ6yU_Kx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BKmzl7DZ.js";import"./with-selector-iPJOBHOF.js";import"./FloatingRootStore-D09T-XRi.js";import"./useOpenChangeComplete-DJzH64cT.js";import"./useAnimationFrame-DhG3GlBo.js";import"./useOnMount-CNo1-Rxv.js";import"./useTimeout-D_AVHOK7.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DtgshQTz.js";import"./store-DTE3N7o8.js";import"./useValueAsRef-B52oWguO.js";import"./useBaseUiId-BtN52xcA.js";import"./safePolygon-Cibno8HQ.js";import"./useFocus-Bg9Wm5bs.js";import"./usePopupHandleStore-C18nUEdA.js";import"./FloatingPortalLite-BiS6jvvx.js";import"./usePositioner-BD5FmkfV.js";import"./DirectionContext--eRjRrIC.js";import"./as-child-button-CInJR-hV.js";import"./overlay-events-CqLvtqRl.js";/* empty css                            */import"./PopoverPopup-psCsgXs2.js";import"./useTriggerFocusGuards-tYlPl1Ne.js";import"./useOpenInteractionType-BfmA0C81.js";import"./useValueChanged-PJHAD-Tr.js";import"./inertValue-CNgW5Qnh.js";import"./useTriggerSwitchTransition-QxGbXwZy.js";import"./useAnchoredPopupScrollLock-BmIWICKo.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C_OomFCv.js";import"./PreviewCardPopup-CyphVQhl.js";import"./use-group-length-BJdGVeZi.js";import"./tooltip-core-ClEObX-C.js";import"./dialog-core-PglUAuLX.js";/* empty css                            */import"./dialog-BV3rX4vd.js";import"./overlay-dialog-D7jr_o__.js";import"./AlertDialogTrigger-Rq8kR_Dv.js";import"./DialogTrigger-Do7fbuxy.js";import"./DialogRoot-BfyjiTpc.js";import"./x-DUIzNqsq.js";import"./useTranslation-DjswYjcp.js";import"./DocumentTypeBadge-C7lLSuhu.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},st={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
