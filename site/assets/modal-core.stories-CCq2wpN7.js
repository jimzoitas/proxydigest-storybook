import{j as o,r}from"./iframe-CZYXov9P.js";/* empty css                      */import{B as v}from"./button-btviNNTv.js";import{I as x}from"./input-OG91yo5X.js";import{M as h}from"./modal-core-Cp6eAOyS.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C7_yGlsc.js";import"./useRender-1UC7_SBj.js";import"./useRenderElement-C88YytSA.js";import"./Indicator-V3Pn9Q0M.js";import"./cn-a2cGjBH1.js";import"./Button-C8to5FqA.js";import"./useButton-ZZa8EQIy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BG3bqcnA.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CeQqr5-X.js";import"./createLucideIcon-DaXqdCyH.js";import"./field-presentation-B00Kmy3w.js";/* empty css                    */import"./composed-surface-xZHgobOo.js";import"./dialog-sOkz4urX.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Bdp5_5EY.js";import"./overlay-events-hIRfM7SB.js";import"./as-child-button-C7if_8Wv.js";import"./AlertDialogTrigger-DOhfvSPZ.js";import"./DialogTrigger-DCOU-uZn.js";import"./useOpenInteractionType-hHOo9-ZX.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BnD7fZD4.js";import"./useOnMount-BuCKk5Ka.js";import"./useAnimationFrame-DQ1Ck22J.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BWHBA7OI.js";import"./index-qqs3jrHD.js";import"./index-B4bYgqv-.js";import"./reason-parts-_38d1tBM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DLX5dtfz.js";import"./with-selector-DdFjKt5H.js";import"./useValueAsRef-B4iSPVF9.js";import"./FloatingRootStore-ClyfcUv-.js";import"./useOpenChangeComplete-CNyXWUc9.js";import"./useTransitionStatus-RcdWyG8G.js";import"./useValueChanged-uZgjJKwk.js";import"./store-BvO1PRRU.js";import"./useBaseUiId-DTFqjkTF.js";import"./composite-DrRmP47D.js";import"./inertValue-Cn4z4Yit.js";import"./usePopupHandleStore-CLJk3QDz.js";import"./DialogRoot-xzdq1T35.js";import"./x-CeGkXHtd.js";import"./popover-DMEStGJx.js";import"./overlay-anchored-BKXhZUfd.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-BByk0VGs.js";import"./safePolygon-ByJ7R1Xh.js";import"./useFocus-1jSjBk2-.js";import"./FloatingPortalLite-BAEkAdJm.js";import"./usePositioner--z6Q7cwv.js";import"./DirectionContext-BrbNk4qZ.js";import"./PopoverPopup-3gx-C76S.js";import"./useTriggerFocusGuards-B5U31Ak-.js";import"./useTriggerSwitchTransition-DemwJz7C.js";import"./useAnchoredPopupScrollLock-dpLGid5J.js";import"./ToolbarRootContext-DBOStxYi.js";import"./PreviewCardPopup-GlfisKHm.js";import"./use-group-length-ePeHNEGn.js";import"./useTranslation-jlF0yXPU.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
