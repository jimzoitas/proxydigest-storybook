import{j as o,r}from"./iframe-snrmB4nh.js";/* empty css                      */import{B as v}from"./button-DqK0lhm2.js";import{I as x}from"./input-Dt8zaeR1.js";import{M as h}from"./modal-core-g5pzJxOj.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CyUd_LR4.js";import"./useRender-oz-3--eE.js";import"./useRenderElement-BMqBeobL.js";import"./Indicator-oosZYB5g.js";import"./cn-a2cGjBH1.js";import"./Button-D4un3TI7.js";import"./useButton-DmX1Tacp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BFc0fVzT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DayO175s.js";import"./createLucideIcon-DuQp4mt0.js";import"./field-presentation-BmzICopI.js";/* empty css                    */import"./composed-surface-CTgTGYca.js";import"./dialog-Du59aR1h.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BK0qofUO.js";import"./overlay-events-kmsJrsmx.js";import"./as-child-button-CMqh-22x.js";import"./AlertDialogTrigger-BjdCbBWs.js";import"./DialogTrigger-HrOkhOOE.js";import"./useOpenInteractionType-Djpn7YY9.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BBQymEmj.js";import"./useOnMount-DDNdZcNC.js";import"./useAnimationFrame-D51Dap7G.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CoYVv9W-.js";import"./index-CRwRjB5t.js";import"./index-BoHotjR1.js";import"./reason-parts-DZjOfIx7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-vjcbC3Vq.js";import"./with-selector-D4gKcW_y.js";import"./useValueAsRef-xzBFxz3Q.js";import"./FloatingRootStore-ev8v7zzF.js";import"./useOpenChangeComplete-8_2FpptF.js";import"./useTransitionStatus-BVZuZOle.js";import"./useValueChanged-B-WYrg0W.js";import"./store-CTYNcLWf.js";import"./useBaseUiId-DGqih4xV.js";import"./composite-DrRmP47D.js";import"./inertValue-CcXPAfmw.js";import"./usePopupHandleStore-D53L32OC.js";import"./DialogRoot-ChrAtj9X.js";import"./x-DYBW5svR.js";import"./popover-DYBQnZAO.js";import"./overlay-anchored-T5MBsLUs.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-C5_60GmH.js";import"./safePolygon-D1J0rEKB.js";import"./useFocus-BmOpTAs9.js";import"./FloatingPortalLite-DTH5wfu0.js";import"./usePositioner-BiH-K8TK.js";import"./DirectionContext-DfNlpfU_.js";import"./PopoverPopup-CLaAloVf.js";import"./useTriggerFocusGuards-bRWcsg0W.js";import"./useTriggerSwitchTransition-raJ-L0-N.js";import"./useAnchoredPopupScrollLock-DC-M0TC3.js";import"./ToolbarRootContext-CANSYYyI.js";import"./PreviewCardPopup-BTMwitND.js";import"./use-group-length-DfMnM0fO.js";import"./useTranslation-lcwFJqn8.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
