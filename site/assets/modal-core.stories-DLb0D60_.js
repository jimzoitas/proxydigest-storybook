import{j as o,r}from"./iframe-B0U7VDM3.js";/* empty css                      */import{B as v}from"./button-MzWgYscp.js";import{I as x}from"./input-CdKMeQW_.js";import{M as h}from"./modal-core-nYKyJlhK.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CBedx7aD.js";import"./useRender-CXtNnCwu.js";import"./useRenderElement-B7KeiO5H.js";import"./Indicator-Be0yf4uI.js";import"./cn-a2cGjBH1.js";import"./Button-DqX1GPOh.js";import"./useButton-C8kSGF5t.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-7LM6NWe1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BzIpY3eb.js";import"./createLucideIcon-Dl6ToLoB.js";import"./field-presentation-oujLIjej.js";/* empty css                    */import"./composed-surface-BS1snbBb.js";import"./dialog-CC5cBQzu.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DFu7SPNL.js";import"./overlay-events-EQrj8SN6.js";import"./as-child-button-MAMbrrx0.js";import"./AlertDialogTrigger-CYhEsHaL.js";import"./DialogTrigger-DholxEq-.js";import"./useOpenInteractionType-OLHVevLc.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-c9EwMmcQ.js";import"./useOnMount-DYhbhnNG.js";import"./useAnimationFrame-BxVclzRw.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CYLuF_4S.js";import"./index-DwrNXSD_.js";import"./index-CODxXjWr.js";import"./reason-parts-B5D2EHzm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-yIfbcfRr.js";import"./with-selector-BzXJIVck.js";import"./useValueAsRef-D7KRNm58.js";import"./FloatingRootStore-Cqtob5Eh.js";import"./useOpenChangeComplete-DYy7dPvv.js";import"./useTransitionStatus-AapAxqlv.js";import"./useValueChanged-CGVyTQZE.js";import"./store-DpcLbiO-.js";import"./useBaseUiId-CgR1faIP.js";import"./composite-DrRmP47D.js";import"./inertValue-NFPePxha.js";import"./usePopupHandleStore-D8cjlEEe.js";import"./DialogRoot-kfNrAjPm.js";import"./x-xdYwOnrx.js";import"./popover-C1h5nbJc.js";import"./overlay-anchored-j5MCR6BF.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-CT0WnOVp.js";import"./safePolygon-DhsLfB6Z.js";import"./useFocus-Dt-yo6ri.js";import"./FloatingPortalLite-7jnK36NE.js";import"./usePositioner-D8meXAyN.js";import"./DirectionContext-B-33kExt.js";import"./PopoverPopup-BTYUQWd0.js";import"./useTriggerFocusGuards-BCikQVMW.js";import"./useTriggerSwitchTransition-BYwE2rvf.js";import"./useAnchoredPopupScrollLock-C1hNdZdG.js";import"./ToolbarRootContext-C5uWBjTA.js";import"./PreviewCardPopup-l1_TSE-b.js";import"./use-group-length-DbfgGzqU.js";import"./useTranslation-_i870O2S.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const qe=["Playground","InitiallyOpen","SubmitAndCancel"];export{c as InitiallyOpen,p as Playground,d as SubmitAndCancel,qe as __namedExportsOrder,Ve as default};
