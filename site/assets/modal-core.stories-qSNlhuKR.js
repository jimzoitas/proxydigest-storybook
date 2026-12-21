import{j as o,r}from"./iframe-473M46_c.js";/* empty css                      */import{B as v}from"./button-CGrNOuWK.js";import{I as x}from"./input-C4TiHcHq.js";import{M as h}from"./modal-core-Dcz-fHTb.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-sdR_fPxZ.js";import"./useRender-DC6iiNmO.js";import"./useRenderElement-D6w3pe3F.js";import"./Indicator-D6VB_unN.js";import"./cn-a2cGjBH1.js";import"./Button-LNBmCyG6.js";import"./useButton-C20_KlVT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DBPStCm4.js";import"./createLucideIcon-BWvRca_2.js";import"./field-presentation-CjCi-iyF.js";/* empty css                    */import"./composed-surface-k_HpyNJ5.js";import"./dialog-CDMkCfe1.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-irIFpU8x.js";import"./overlay-events-BfMKLhac.js";import"./as-child-button-DtG226Z0.js";import"./AlertDialogTrigger-Cl3poAdt.js";import"./DialogTrigger-WHEC78Xm.js";import"./useOpenInteractionType-Boz992ES.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-D-xbTA-D.js";import"./useOnMount-qTRCISn7.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CNlkUu0G.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./reason-parts-Dn-mUsUm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DS7V8_rc.js";import"./with-selector-CF55ebrP.js";import"./useValueAsRef-BTqmrD4b.js";import"./FloatingRootStore-D9UYe6p-.js";import"./useOpenChangeComplete-Codd9COy.js";import"./useTransitionStatus-D7q-qPXt.js";import"./useValueChanged-DupmZjRG.js";import"./store-DKYcd1C5.js";import"./useBaseUiId-CHsVR87L.js";import"./composite-DrRmP47D.js";import"./inertValue-YXvUB7SR.js";import"./usePopupHandleStore-aLEM-kgI.js";import"./DialogRoot-Bhsfd5X3.js";import"./x-CA17qf83.js";import"./popover-3Jkqfw84.js";import"./overlay-anchored-diHCBmGe.js";import"./numeric-defaults-sbxQajHi.js";import"./TooltipProvider-HLccSbUK.js";import"./safePolygon-sKEdlSjv.js";import"./useFocus-Nv_Pu-Hw.js";import"./FloatingPortalLite-mwr5OuUb.js";import"./usePositioner-CGBDuagx.js";import"./DirectionContext-CHLIBynv.js";import"./PopoverPopup-B2JXyjGz.js";import"./useTriggerFocusGuards-DsPZOKig.js";import"./useTriggerSwitchTransition-Cpsv824o.js";import"./useAnchoredPopupScrollLock-V8ExjVhd.js";import"./ToolbarRootContext-BwiwQwam.js";import"./PreviewCardPopup-dVxybUcS.js";import"./use-group-length-BdBpmVoB.js";import"./useTranslation-IGoLVzQm.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
