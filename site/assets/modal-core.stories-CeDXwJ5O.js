import{j as o,r}from"./iframe-Cm8XDXTZ.js";/* empty css                      */import{B as v}from"./button-BplgiA2a.js";import{I as x}from"./input-BrjmYP9G.js";import{M as h}from"./modal-core-Bswanb6d.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-3deyUbQF.js";import"./useRender-4GSQzabl.js";import"./useRenderElement-D7iaB06C.js";import"./Indicator-REpy4HqM.js";import"./cn-a2cGjBH1.js";import"./Button-DZ_CYnzd.js";import"./useButton-C-4nx-XH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CndzBRSb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BUcpWBb6.js";import"./createLucideIcon-By-PM0Zb.js";import"./field-presentation-DBMYzp1I.js";/* empty css                    */import"./composed-surface-B2y5RPUz.js";import"./dialog-VQv2YLUY.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DCO2CHOw.js";import"./overlay-events-c7RA8HHn.js";import"./as-child-button-B8etv9of.js";import"./AlertDialogTrigger-B_-OLgxX.js";import"./DialogTrigger-DtDfZxum.js";import"./useOpenInteractionType-COu2JRzR.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BlAYcMUM.js";import"./useOnMount-B8gkOYIQ.js";import"./useAnimationFrame-XHleqANX.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Cx6cpOQ0.js";import"./index-316G9KSM.js";import"./index-CfxTaUhc.js";import"./reason-parts-D2rMawbO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CrggaeE8.js";import"./with-selector-DqwbUvDa.js";import"./useValueAsRef-B29S8KL-.js";import"./FloatingRootStore-BALYy6iI.js";import"./useOpenChangeComplete-DYXpVcpa.js";import"./useTransitionStatus-BcVNt6sM.js";import"./useValueChanged-7c5gkoeD.js";import"./store-CJZtUkBm.js";import"./useBaseUiId-Bf3Ir72F.js";import"./composite-DrRmP47D.js";import"./inertValue-DY2d2EZi.js";import"./usePopupHandleStore-C0j3Y4yr.js";import"./DialogRoot-BoWSpb1J.js";import"./x-KsEJq6Q_.js";import"./popover-o53JHfw9.js";import"./overlay-anchored-HErYarpx.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-Debrp998.js";import"./safePolygon-BZIlSUpC.js";import"./useFocus-CO-CoRGF.js";import"./FloatingPortalLite-DFGxb4vE.js";import"./usePositioner-CzwRUkoV.js";import"./DirectionContext-CpxcLS4n.js";import"./PopoverPopup-C7liE7Qh.js";import"./useTriggerFocusGuards-8FGn7JSH.js";import"./useTriggerSwitchTransition-3GeH5qV2.js";import"./useAnchoredPopupScrollLock-Cj3VEbSF.js";import"./ToolbarRootContext-CU7WjHCR.js";import"./PreviewCardPopup-7AP-LYg3.js";import"./use-group-length-BPX66G11.js";import"./useTranslation-CekVV8LK.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
