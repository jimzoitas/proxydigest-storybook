import{i as o}from"./iframe-CW8N-ZDm.js";import{G as B}from"./store-Br9PG5pK.js";import{U as c}from"./Documents.types-DFMEX-rs.js";import{U as S}from"./UploadSessionsList-BM7C3hBF.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-C39X8DRd.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums--4-MUYBu.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BrH9XNzf.js";import"./createLucideIcon-DDD8KkRr.js";import"./scale-D0KYEWIL.js";import"./flask-conical-boNsXbZW.js";import"./square-pen-Dy9IyTmt.js";import"./index-BxMWuehQ.js";import"./index-CXoLH3X3.js";import"./index-D7x_xPnY.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";/* empty css                        */import"./button-qifuFSx9.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CPl3nq6z.js";import"./useRender-1NdiA3-x.js";import"./useRenderElement-BJKRzlYf.js";import"./Indicator-CxH7rrHa.js";import"./cn-a2cGjBH1.js";import"./Button-DJlac4K2.js";import"./useButton-D5jCTVYw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CR0RURkk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dsfehicr.js";import"./Typography-DK92YhJI.js";import"./tooltip-BMXvCJyL.js";/* empty css                 */import"./overlay-anchored-DBy9mw5r.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-BevGyewk.js";import"./ReactStore-C-A2caCO.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cg-S9_s3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Ge6leiZY.js";import"./with-selector-C95GG46C.js";import"./FloatingRootStore-COmg76_y.js";import"./useOpenChangeComplete-Pw57b6t0.js";import"./useAnimationFrame-Dky7cEq1.js";import"./useOnMount-C6NUBQeL.js";import"./useTimeout-DXq4-qQ9.js";import"./useTransitionStatus-BXIBLmGE.js";import"./store-BRRSGkP8.js";import"./useValueAsRef-DaIpz7dg.js";import"./useBaseUiId-wGG5l8Ls.js";import"./safePolygon-DymZ6iq9.js";import"./useFocus-CuKOBHuF.js";import"./usePopupHandleStore-BqqJcEqo.js";import"./FloatingPortalLite-BCuhYcAJ.js";import"./usePositioner-7Qf8HLZb.js";import"./DirectionContext-D35RZei5.js";import"./as-child-button-D0dsfaF4.js";import"./overlay-events-iQw7wGr9.js";/* empty css                            */import"./PopoverPopup-BpgUphct.js";import"./useTriggerFocusGuards-BlIknYSr.js";import"./useOpenInteractionType-Cv3tsY4x.js";import"./useValueChanged-B3VxAVkT.js";import"./inertValue-Cd50due_.js";import"./useTriggerSwitchTransition-C_16HJtq.js";import"./useAnchoredPopupScrollLock-BK_ROZhS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Cv-ubsaE.js";import"./PreviewCardPopup-DqDNG0GM.js";import"./use-group-length-SWHxKxJz.js";import"./tooltip-core-BWfRTNsK.js";import"./dialog-core-BquRofIM.js";/* empty css                            */import"./dialog-BgMOGwWS.js";import"./overlay-dialog-DIeYtmch.js";import"./AlertDialogTrigger-CA0Fxg3a.js";import"./DialogTrigger-C95unBBQ.js";import"./DialogRoot-BlfMeCGV.js";import"./x-DkFJ1CPL.js";import"./useTranslation-CAml8r8M.js";import"./DocumentTypeBadge-KB8vY70P.js";const{expect:t,userEvent:u,waitFor:v,within:a}=__STORYBOOK_MODULE_TEST__,d="2026-01-02T10:00:00Z";function p(n,e,i){return{id:n,document_entity:"generic",status:i,original_filename:e,content_type:"application/pdf",metadata:{},replace_document_id:null,failure_reason:i===c.FAILED?"The upload could not be completed. Please try the file again.":null,result_document_id:null,staging_container_name:"storybook-documents",staging_blob_path:e,dismissed_at:null,created_at:d,created_by:"storybook-user",updated_at:d}}const h=p(4201,"Supplier specification.pdf",c.FAILED),y=p(4202,"Ingredient certificate.pdf",c.UPLOADED),m=p(4203,"Technical reference.pdf",c.CREATED),g={batchId:"storybook-active-upload",entityId:"",documentType:"generic",startedAt:d,files:{reference:{fileId:"reference",fileName:m.original_filename,fileSize:1048576,status:"uploading",progress:45,sessionId:m.id}}},at={title:"Product examples/Documents/Upload Sessions",id:"modules-documents-upload-sessions",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The actual upload-session list used by the ingredient Documents upload view. These examples use the normal Storybook runtime and real document reducers. Failed uploads expose Dismiss; stale server uploads expose a confirmation with Cancel upload and Keep waiting. A live upload remains protected from dismissal. The saga-less story store does not run backend dismissal or cancellation requests; the production component and action payloads are unchanged."}}},args:{documentEntity:"generic"},argTypes:{documentEntity:{control:!1},entityId:{control:!1},entityIdField:{control:!1}}},s={parameters:{store:{preloadedState:{documents:{uploadSessions:[h,y],uploadSessionsLoading:!1,activeBatches:{},hiddenSessionIds:[]}}}},play:async({canvasElement:n})=>{const e=a(n),i=a(n.ownerDocument.body);await t(e.getByRole("button",{name:o.t("documents:upload.dismissAction")})).toBeEnabled();const f=e.getByRole("button",{name:o.t("documents:upload.hideStuckAction")});await u.click(f);const l=await i.findByRole("dialog",{name:o.t("documents:upload.sessions.hideConfirm.title")});await t(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.confirmLabel")})).toBeEnabled(),await u.click(a(l).getByRole("button",{name:o.t("documents:upload.sessions.hideConfirm.cancelLabel")})),await v(()=>t(i.queryByRole("dialog")).not.toBeInTheDocument()),await t(e.getByText(y.original_filename)).toBeInTheDocument(),await t(B().getState().documents.hiddenSessionIds).toEqual([]),await t(e.getByText(h.original_filename)).toBeInTheDocument()}},r={parameters:{store:{preloadedState:{documents:{uploadSessions:[m],uploadSessionsLoading:!1,activeBatches:{[g.batchId]:g},hiddenSessionIds:[]}}},docs:{description:{story:"A live batch shows upload progress even when its server timestamp is old. The existing list does not offer cancellation while bytes are being sent; Cancel upload is reserved for a stale server session after confirmation."}}},play:async({canvasElement:n})=>{const e=a(n);await t(e.getByText(m.original_filename)).toBeInTheDocument(),await t(e.getByText("Uploading…")).toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.dismissAction")})).not.toBeInTheDocument(),await t(e.queryByRole("button",{name:o.t("documents:upload.hideStuckAction")})).not.toBeInTheDocument()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
