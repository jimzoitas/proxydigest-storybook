import{j as o,r}from"./iframe-D5cnU-Q5.js";/* empty css                      */import{B as v}from"./button-CMPsZLmO.js";import{I as x}from"./input-DZwDs1KU.js";import{M as h}from"./modal-core-3RwnhKEN.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B6-q9IFB.js";import"./useRender-BmWnGMdM.js";import"./useRenderElement-JCIFqEXl.js";import"./Indicator-Bhl0afPc.js";import"./cn-a2cGjBH1.js";import"./Button-DrFMoR_0.js";import"./useButton-D3s3U2v5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CXfdBHlt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DBAVi8DP.js";import"./createLucideIcon-B58riMH_.js";import"./field-presentation-D2SkIjQt.js";/* empty css                    */import"./composed-surface-CwIVH8QA.js";import"./dialog-Dypfx7vc.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CBCgOcvZ.js";import"./overlay-events-GYID8-uv.js";import"./as-child-button-LYfs4pRI.js";import"./AlertDialogTrigger-CarQLoRF.js";import"./DialogTrigger-imhGmTj0.js";import"./useOpenInteractionType-C1XNMruC.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DUghPPSd.js";import"./useOnMount-DaYv3Fts.js";import"./useAnimationFrame-D__YizHB.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-aD4u01L-.js";import"./index-hOQfYw2U.js";import"./index-Dag_H3TU.js";import"./reason-parts-CiUo_VvW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BX2-GFe-.js";import"./with-selector-DutPb5GX.js";import"./useValueAsRef-DC5xFxBB.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BX0oj42-.js";import"./useOpenChangeComplete-BEA2dr5x.js";import"./useTransitionStatus-CGwK3W5V.js";import"./useValueChanged-WccA2QYp.js";import"./store-Bl3uI0ul.js";import"./useBaseUiId-BOocwKDi.js";import"./composite-DrRmP47D.js";import"./inertValue-DJvibJd9.js";import"./usePopupHandleStore-9kbEy_yz.js";import"./DialogRoot-C4OkjMqi.js";import"./x-C6GLKq65.js";import"./popover-DPS4kndj.js";import"./overlay-anchored-Gvz133Ma.js";import"./numeric-defaults-C8oNDY07.js";import"./TooltipProvider-2JNLM-nf.js";import"./safePolygon-n589HrYv.js";import"./useFocus-BBJ-LZeG.js";import"./FloatingPortalLite-CqWKTDFR.js";import"./usePositioner-DPsd9S96.js";import"./DirectionContext-CJhLdfAX.js";import"./PopoverPopup-CScnkriQ.js";import"./useTriggerFocusGuards-CVTy6Nnx.js";import"./useTriggerSwitchTransition-DdlTQPe5.js";import"./useAnchoredPopupScrollLock-CqqGhKdt.js";import"./ToolbarRootContext-Du1AaatY.js";import"./PreviewCardPopup-D6yHycN-.js";import"./use-group-length-C7oEBG2h.js";import"./useTranslation-B03htY9T.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 480
      }
    }
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open form modal"
    }));
    const dialog = within(await within(document.body).findByRole("dialog", {
      name: "Edit details"
    }));
    await userEvent.clear(dialog.getByRole("textbox", {
      name: "Name"
    }));
    await userEvent.type(dialog.getByRole("textbox", {
      name: "Name"
    }), "Updated title");
    await userEvent.click(dialog.getByRole("button", {
      name: "Save"
    }));
    await expect(canvas.getByText("Saved locally: Updated title")).toBeVisible();
    await expect(args.onConfirm).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", {
      name: "Open form modal"
    }));
    await userEvent.click(within(await within(document.body).findByRole("dialog", {
      name: "Edit details"
    })).getByRole("button", {
      name: "Cancel"
    }));
    await expect(args.onCancel).toHaveBeenCalled();
  }
}`,...d.parameters?.docs?.source}}};const Ke=["Playground","InitiallyOpen","SubmitAndCancel"];export{c as InitiallyOpen,p as Playground,d as SubmitAndCancel,Ke as __namedExportsOrder,qe as default};
