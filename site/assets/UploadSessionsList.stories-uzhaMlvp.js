import{i as o}from"./iframe-i7J4H0i-.js";import{F as B}from"./store-yIgevE6K.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-3oVBf7hm.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-Cwr1IOUR.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CvU4C0To.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bm7ucAMs.js";import"./createLucideIcon-CTOGTvxC.js";import"./scale-woGlsM92.js";import"./flask-conical-BdnJ2YHX.js";import"./square-pen-Dp4_WDMF.js";import"./index-Bi7BLDNs.js";import"./index-C9JHNWZB.js";import"./index-BqaEnZwZ.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";/* empty css                        */import"./button-C6WpZoYy.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B-F0yDUH.js";import"./useRender-BwMPWdfR.js";import"./useRenderElement-C_4Sdob6.js";import"./Indicator-DDNXbtEa.js";import"./cn-a2cGjBH1.js";import"./Button-D3baDISc.js";import"./useButton-CcGZA7hR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BEGvrGLH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BeAwM5VX.js";import"./Typography-DawWPyie.js";import"./tooltip-D1OZI5Ln.js";/* empty css                 */import"./overlay-anchored-CLYrSDOn.js";import"./numeric-defaults-CEb0hA8-.js";import"./TooltipProvider-BCi6pxql.js";import"./ReactStore-fjE7Ev60.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BTqOeHbu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3kb4OBI.js";import"./with-selector-BmO_npoF.js";import"./FloatingRootStore-CThhGMP0.js";import"./useOpenChangeComplete-vcK6Zjnm.js";import"./useAnimationFrame-DwxE80BR.js";import"./useOnMount-DluwfJR1.js";import"./useTimeout-Cb6ELCpy.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BkwXnxbF.js";import"./store-DKmDz6oQ.js";import"./useValueAsRef-BSx7kni9.js";import"./useBaseUiId-CB4Hn50s.js";import"./safePolygon-D06wCyxJ.js";import"./useFocus-DTBaCCTW.js";import"./usePopupHandleStore-B5MYUN4E.js";import"./FloatingPortalLite-QT2yztxw.js";import"./usePositioner-CThXb9Bs.js";import"./DirectionContext-UM67Wly8.js";import"./as-child-button-DKsGAs9f.js";import"./overlay-events-Ai0gMEKO.js";/* empty css                            */import"./PopoverPopup-Y7JZvwhh.js";import"./useTriggerFocusGuards-BUWipOYm.js";import"./useOpenInteractionType-DcDKqmg7.js";import"./useValueChanged-CcgPv7Q_.js";import"./inertValue-BtwVQ0Si.js";import"./useTriggerSwitchTransition-CC3QOdSU.js";import"./useAnchoredPopupScrollLock-BJv2kncJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CrRH0mDq.js";import"./PreviewCardPopup-ZAWv24Iz.js";import"./use-group-length-D9chhXjX.js";import"./tooltip-core-xzmBe55_.js";import"./dialog-core-B5x1c7cN.js";/* empty css                            */import"./dialog-5F36tz40.js";import"./overlay-dialog-DH_kJS7w.js";import"./AlertDialogTrigger-BIE-8zn-.js";import"./DialogTrigger-BPteVdOg.js";import"./DialogRoot-EMWPrJci.js";import"./x-CarLLnaM.js";import"./useTranslation-DMr_TXJj.js";import"./DocumentTypeBadge-CQw5Av6r.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},st={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
