import{j as o,r}from"./iframe-FUMz6OG1.js";/* empty css                      */import{B as v}from"./button-CexATdp1.js";import{I as x}from"./input-B8VVG5m9.js";import{M as h}from"./modal-core-DAV6Bvl9.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B9U5gU9m.js";import"./useRender-Bdl8YDFg.js";import"./useRenderElement-BjAF7kKr.js";import"./Indicator-CFuwPfZz.js";import"./cn-a2cGjBH1.js";import"./Button-Df_CX3gp.js";import"./useButton-BstOWMYH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-ITxlB06v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CAhwvBXE.js";import"./createLucideIcon-DuD5w5Tt.js";import"./field-presentation-BO9-Icq_.js";/* empty css                    */import"./composed-surface-BY5BpYBm.js";import"./dialog-B0tlWwbt.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BlHLeIcg.js";import"./overlay-events-NERjO7DB.js";import"./as-child-button-DRI-eByv.js";import"./AlertDialogTrigger-CZAfeENr.js";import"./DialogTrigger-BtwW5-6R.js";import"./useOpenInteractionType-CszOAB_Z.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Bq7S0BSF.js";import"./useOnMount-DUvEehdB.js";import"./useAnimationFrame-DAbDC2qy.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DX-rIyff.js";import"./index-CVg8ps2b.js";import"./index-DqINSmE4.js";import"./reason-parts-DdtDrN12.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-gU0P9MXS.js";import"./with-selector-Cb6pDRVW.js";import"./useValueAsRef-C57qdzJ0.js";import"./FloatingRootStore-CIRtJOE6.js";import"./useOpenChangeComplete-BV53CWPA.js";import"./useTransitionStatus-BM6Z4C5O.js";import"./useValueChanged-CmzciZTt.js";import"./store-DT3L07VD.js";import"./useBaseUiId-C6fi_R8g.js";import"./composite-DrRmP47D.js";import"./inertValue-D1kwPKlQ.js";import"./usePopupHandleStore-CjSL4uXt.js";import"./DialogRoot-B8d3d7LE.js";import"./x-UTRApfpW.js";import"./popover-BF_gmVrp.js";import"./overlay-anchored-BkWzyNTK.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-Do4HHi6x.js";import"./safePolygon-C6rZsu54.js";import"./useFocus-D-7JQO1z.js";import"./FloatingPortalLite-DV4T0m8R.js";import"./usePositioner-DhY7l7ph.js";import"./DirectionContext-4ufRm6LT.js";import"./PopoverPopup-C5nbjXCJ.js";import"./useTriggerFocusGuards-DuaaI8Xp.js";import"./useTriggerSwitchTransition-BhqYIERP.js";import"./useAnchoredPopupScrollLock-BAuTIphF.js";import"./ToolbarRootContext-CYHCKeJw.js";import"./PreviewCardPopup-vXcT74p1.js";import"./use-group-length-CvYB5Qyl.js";import"./useTranslation-BaubqwPe.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
