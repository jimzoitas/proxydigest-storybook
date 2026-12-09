import{j as o,r}from"./iframe-B7IXMWwg.js";/* empty css                      */import{B as v}from"./button-pqSN5u-B.js";import{I as x}from"./input-lsynfASX.js";import{M as h}from"./modal-core-ZH0O5osc.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CCPaPu1y.js";import"./useRender-CO_zsSq4.js";import"./useRenderElement-CqUEyVHp.js";import"./Indicator-BUz957UP.js";import"./cn-a2cGjBH1.js";import"./Button-CTlnC0G_.js";import"./useButton-BjxGNfbt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dz4mrs7I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-WCiwWXO5.js";import"./createLucideIcon-BasYUFmS.js";import"./field-presentation-CRR2ti7i.js";/* empty css                    */import"./composed-surface-ardfXboG.js";import"./dialog-BZepTQgo.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DcEo9ORi.js";import"./overlay-events-nx_zyjr6.js";import"./as-child-button-BMnh2rLI.js";import"./AlertDialogTrigger-CiVXuPnp.js";import"./DialogTrigger-CjW-KnJL.js";import"./useOpenInteractionType-BsRzFlAH.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-mrhg2LMr.js";import"./useOnMount-B6H1YElu.js";import"./useAnimationFrame-A0KrBL7n.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BeAJZISV.js";import"./index-Bq5H0S8f.js";import"./index-CMbNDnbA.js";import"./reason-parts-DfEDQ4pH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DDv5TfVw.js";import"./with-selector-CTXqf21p.js";import"./useValueAsRef-CWQE_d3t.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-tfsrM9_y.js";import"./useOpenChangeComplete-BA6poHOd.js";import"./useTransitionStatus-CCn15hfg.js";import"./useValueChanged-DgNTcbeq.js";import"./store-B98-6tlw.js";import"./useBaseUiId-CZXOX6yR.js";import"./composite-DrRmP47D.js";import"./inertValue-C4lxd5IC.js";import"./usePopupHandleStore-CQCOiGMH.js";import"./DialogRoot-DefjIRSR.js";import"./x-BrTvOrfR.js";import"./popover-CUZC0-Bd.js";import"./overlay-anchored-Dmvq4kHd.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-BYF_FbCe.js";import"./safePolygon-ClMAk9t7.js";import"./useFocus-B4Uiz2DC.js";import"./FloatingPortalLite-B8bQKbM0.js";import"./usePositioner-B147A8Ii.js";import"./DirectionContext-Dc4Jy2Ff.js";import"./PopoverPopup-BXPt0MpT.js";import"./useTriggerFocusGuards-CQGYni5L.js";import"./useTriggerSwitchTransition-8Ro3kQvs.js";import"./useAnchoredPopupScrollLock-XDnOOSfx.js";import"./ToolbarRootContext-DSsqTgBz.js";import"./PreviewCardPopup-D7NVAAOE.js";import"./use-group-length-DUwYE6aj.js";import"./useTranslation-CIkD-zo7.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
