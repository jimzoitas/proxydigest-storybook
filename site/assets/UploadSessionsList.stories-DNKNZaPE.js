import{i as o}from"./iframe-BShXrneM.js";import{H as B}from"./store-D8ZG7-YV.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-DncIDeEE.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-DIekhr3U.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-C1bzZSvg.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DMUlTv66.js";import"./createLucideIcon-_ylqrHef.js";import"./scale-DEEqnEOF.js";import"./flask-conical-Cib6ClkC.js";import"./square-pen-ChUHp8v8.js";import"./index-BWrNcJCY.js";import"./index-By73rpy1.js";import"./index-wyukhVK-.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-BxIHG4pN.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CrWo9Esu.js";import"./useRender-u0gAJH20.js";import"./useRenderElement-DuMzNHJd.js";import"./Indicator-DHZPmzqO.js";import"./cn-a2cGjBH1.js";import"./Button-DXBuRcX5.js";import"./useButton-Dc0Vk7TR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DVYm4xjf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-8FhFwU7C.js";import"./Typography-xP4PL92W.js";import"./tooltip-M_M6KyXU.js";/* empty css                 */import"./overlay-anchored-CFg8slvj.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-CTBnjZT4.js";import"./ReactStore-DsYUZiZV.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BdeZAc8Z.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1ncqkaL.js";import"./with-selector-DRuf0M_r.js";import"./FloatingRootStore-BM1xKx_d.js";import"./useOpenChangeComplete-DzRKlkcP.js";import"./useAnimationFrame-CJbIQ794.js";import"./useOnMount-DeHNLZXd.js";import"./useTimeout-DzScB44P.js";import"./useTransitionStatus-CxXVoRn0.js";import"./store-CrdniPdT.js";import"./useValueAsRef-DesQEiyj.js";import"./useBaseUiId-8nHb-tA0.js";import"./safePolygon-DxBAJ0Jh.js";import"./useFocus-By52VOKD.js";import"./usePopupHandleStore-DkH66gze.js";import"./FloatingPortalLite-BnpSq7C0.js";import"./usePositioner-HsSXM_wV.js";import"./DirectionContext-XpQRyNOS.js";import"./as-child-button-DuxYtfnt.js";import"./overlay-events-syoNUo7t.js";/* empty css                            */import"./PopoverPopup-Bf1j8WXz.js";import"./useTriggerFocusGuards-BpiAKEsc.js";import"./useOpenInteractionType-CfWyHij6.js";import"./useValueChanged-Cp5AqgY1.js";import"./inertValue-DXlS1rkW.js";import"./useTriggerSwitchTransition-B50ryPDu.js";import"./useAnchoredPopupScrollLock-CcxPpN17.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-YQaKc-RT.js";import"./PreviewCardPopup-s3Jag0U8.js";import"./use-group-length-CxU6Iz_O.js";import"./tooltip-core-DvvxwUle.js";import"./dialog-core-Dc7ojyNC.js";/* empty css                            */import"./dialog-xW162Tny.js";import"./overlay-dialog-CNRddGN8.js";import"./AlertDialogTrigger-BA7Y2hSw.js";import"./DialogTrigger-Db_nLih7.js";import"./DialogRoot-Bds7jC3q.js";import"./x-BopvEAqy.js";import"./useTranslation-CpB5q_vP.js";import"./DocumentTypeBadge-B6lKKd0D.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
