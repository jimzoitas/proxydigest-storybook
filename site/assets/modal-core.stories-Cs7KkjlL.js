import{j as o,r}from"./iframe-C9cf-w0u.js";/* empty css                      */import{B as v}from"./button-CQ63KTFi.js";import{I as x}from"./input-D1W6DKze.js";import{M as h}from"./modal-core-D-XWN7d3.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B_DAoVMs.js";import"./useRender-yNoMn6AN.js";import"./useRenderElement-Zvaqxior.js";import"./Indicator-CItzkBsO.js";import"./cn-a2cGjBH1.js";import"./Button-CLdYgmad.js";import"./useButton-PoXV5sUx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CRSTQx_I.js";import"./createLucideIcon-DY0u1_Rk.js";import"./field-presentation-CeVxJ1Xz.js";/* empty css                    */import"./composed-surface-DN2MXc5n.js";import"./dialog-C5PB4-5E.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BJBQcV93.js";import"./overlay-events-DcmF_br9.js";import"./as-child-button-CYyweNof.js";import"./AlertDialogTrigger-D_UVcgXM.js";import"./DialogTrigger-C7a0JBeC.js";import"./useOpenInteractionType-CuYylkTt.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-p4W3nE0m.js";import"./useOnMount-Doidugi8.js";import"./useAnimationFrame-CfKrdLZm.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-B-XB5TZ-.js";import"./index-DCWpSku4.js";import"./index-y1qCSHn0.js";import"./reason-parts-B9khEa39.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DVxLxI68.js";import"./with-selector-BcQO5I4c.js";import"./useValueAsRef-BvJk970x.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DA4j6IZu.js";import"./useOpenChangeComplete-Dot0EBjZ.js";import"./useTransitionStatus-DqqbQNdN.js";import"./useValueChanged-CNNkQZ8d.js";import"./store-G_Cd1I7x.js";import"./useBaseUiId-CIt-yzM5.js";import"./composite-DrRmP47D.js";import"./inertValue-sY_AGGYa.js";import"./usePopupHandleStore-CHHfOHM0.js";import"./DialogRoot-i9Ofrv59.js";import"./x-5zXHu5Rg.js";import"./popover-BjdH6o2y.js";import"./overlay-anchored-DzqSlQdA.js";import"./numeric-defaults-C7jthEVo.js";import"./TooltipProvider-BiZMVB8Z.js";import"./safePolygon-CI9jh4Qo.js";import"./useFocus-BW8Ni4bL.js";import"./FloatingPortalLite-TarZojBY.js";import"./usePositioner-Cqq7RkNY.js";import"./DirectionContext-C322lPPs.js";import"./PopoverPopup-InSSmeGe.js";import"./useTriggerFocusGuards-CR4KkgSs.js";import"./useTriggerSwitchTransition-OtcxEoIa.js";import"./useAnchoredPopupScrollLock-Cbp0URBG.js";import"./ToolbarRootContext-doA_nveq.js";import"./PreviewCardPopup-3vIVPo14.js";import"./use-group-length-Cxc-4BLF.js";import"./useTranslation-Ci4CigWo.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
