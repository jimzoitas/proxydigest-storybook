import{j as o,r}from"./iframe-b08CL0Tt.js";/* empty css                      */import{B as v}from"./button-BZKVQJeR.js";import{I as x}from"./input-CqjYHtsO.js";import{M as h}from"./modal-core-BjuJLiGp.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Dz47iB6Z.js";import"./useRender-Bba1x8Px.js";import"./useRenderElement-CubbNJPl.js";import"./Indicator-Bu1a5kv6.js";import"./cn-a2cGjBH1.js";import"./Button-BQBVW9tJ.js";import"./useButton-ZH7B4UaM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DnspmUN2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-oG-_W2UD.js";import"./createLucideIcon-CRXxcETd.js";import"./field-presentation-Cjzewa0k.js";/* empty css                    */import"./composed-surface-CvSYC9jb.js";import"./dialog-iS8K7zkT.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-eWv83DQx.js";import"./overlay-events-COfmTlWz.js";import"./as-child-button-CJixzbsr.js";import"./AlertDialogTrigger-3RN8FETC.js";import"./DialogTrigger-C5834Kn8.js";import"./useOpenInteractionType-CIDeTdCb.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DyLDEu1r.js";import"./useOnMount-CK6-hL3C.js";import"./useAnimationFrame-DkFTi-vM.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CFC6iAqh.js";import"./index-xFlEEnvo.js";import"./index-DDkUOEBV.js";import"./reason-parts-CNIlUmXg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B5KWJkgy.js";import"./with-selector-DVAayoxm.js";import"./useValueAsRef-BmSOVqeu.js";import"./FloatingRootStore-DHpdOtOy.js";import"./useOpenChangeComplete-BUgiBNZC.js";import"./useTransitionStatus-GWom9fdl.js";import"./useValueChanged-vvbgxW4N.js";import"./store-BqKduGCp.js";import"./useBaseUiId-DFMyleJt.js";import"./composite-DrRmP47D.js";import"./inertValue-CUhGmloA.js";import"./usePopupHandleStore-PPoEdzwl.js";import"./DialogRoot-u8JKrXyC.js";import"./x-D2n_Da5l.js";import"./popover-CP4WSMsW.js";import"./overlay-anchored-DltCUVKu.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-C5owzEVS.js";import"./safePolygon-D0HdmRv0.js";import"./useFocus-DLJIbrrN.js";import"./FloatingPortalLite-CIrSM_Il.js";import"./usePositioner-BQSA4_zf.js";import"./DirectionContext-CJ-T_buv.js";import"./PopoverPopup-BBv_6l-2.js";import"./useTriggerFocusGuards-DQ3My66s.js";import"./useTriggerSwitchTransition-KOwNEcSM.js";import"./useAnchoredPopupScrollLock-DLOjYKtP.js";import"./ToolbarRootContext-CaRs4hK1.js";import"./PreviewCardPopup-DS82xFwQ.js";import"./use-group-length-DTcGdos3.js";import"./useTranslation-BGefY6_3.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
