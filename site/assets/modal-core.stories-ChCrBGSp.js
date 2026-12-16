import{j as o,r}from"./iframe-IrDTGiWi.js";/* empty css                      */import{B as v}from"./button-CHudvXcI.js";import{I as x}from"./input-DynixNLL.js";import{M as h}from"./modal-core-CsG3JLNT.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DVk4Api8.js";import"./useRender-DPN7cyCy.js";import"./useRenderElement-CPCQbTbF.js";import"./Indicator-BF4n60DR.js";import"./cn-a2cGjBH1.js";import"./Button-BWLdQl3K.js";import"./useButton-CXhKe4zg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-AihMj8VP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B-5C-GSg.js";import"./createLucideIcon-CDeiKUBa.js";import"./field-presentation-hbujTT78.js";/* empty css                    */import"./composed-surface-BGUY67xX.js";import"./dialog-B5YM6lUV.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BbXHAuF4.js";import"./overlay-events-CQ7q02wP.js";import"./as-child-button-AMzLCYgW.js";import"./AlertDialogTrigger-BJIKY65u.js";import"./DialogTrigger-C9QD30d9.js";import"./useOpenInteractionType-BM37SVmV.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BgI6cLjt.js";import"./useOnMount-Dflp9aT-.js";import"./useAnimationFrame-DMVsKf-k.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DYGbkr1B.js";import"./index-CS9r_v_1.js";import"./index-D6et2Ewu.js";import"./reason-parts-bZI5Q683.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DK07hTNQ.js";import"./with-selector-BAjighfD.js";import"./useValueAsRef-CX8Ga49Y.js";import"./FloatingRootStore-BBL8cxwe.js";import"./useOpenChangeComplete-Bh1BeCL1.js";import"./useTransitionStatus-BW4SZMFc.js";import"./useValueChanged-BOG0-026.js";import"./store-C1iqk8lW.js";import"./useBaseUiId-BFHsJs3M.js";import"./composite-DrRmP47D.js";import"./inertValue-BEwELs3w.js";import"./usePopupHandleStore-DnbHAuSM.js";import"./DialogRoot-IhtgeLtI.js";import"./x-DSRiWklO.js";import"./popover-08mcTCM4.js";import"./overlay-anchored-BG0hUrp3.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-BUjVtlIx.js";import"./safePolygon-znpFOq1d.js";import"./useFocus-ChT9OXDI.js";import"./FloatingPortalLite-BJiu6RnC.js";import"./usePositioner-DywVRy8_.js";import"./DirectionContext-C60_knaI.js";import"./PopoverPopup-DDFBVt3y.js";import"./useTriggerFocusGuards-DyiL0Llu.js";import"./useTriggerSwitchTransition-D2dtmrI1.js";import"./useAnchoredPopupScrollLock-DNqjXG5z.js";import"./ToolbarRootContext-C5NyGTv8.js";import"./PreviewCardPopup-924Jksgt.js";import"./use-group-length-TqeqneAS.js";import"./useTranslation-BgA_nCQG.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
