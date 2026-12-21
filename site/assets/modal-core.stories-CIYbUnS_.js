import{j as o,r}from"./iframe-BShXrneM.js";/* empty css                      */import{B as v}from"./button-BxIHG4pN.js";import{I as x}from"./input-DpEzMgiE.js";import{M as h}from"./modal-core-Cy5izfkw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CrWo9Esu.js";import"./useRender-u0gAJH20.js";import"./useRenderElement-DuMzNHJd.js";import"./Indicator-DHZPmzqO.js";import"./cn-a2cGjBH1.js";import"./Button-DXBuRcX5.js";import"./useButton-Dc0Vk7TR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DVYm4xjf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-8FhFwU7C.js";import"./createLucideIcon-_ylqrHef.js";import"./field-presentation-BaKatsv1.js";/* empty css                    */import"./composed-surface-C3MvLXEz.js";import"./dialog-xW162Tny.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CNRddGN8.js";import"./overlay-events-syoNUo7t.js";import"./as-child-button-DuxYtfnt.js";import"./AlertDialogTrigger-BA7Y2hSw.js";import"./DialogTrigger-Db_nLih7.js";import"./useOpenInteractionType-CfWyHij6.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DzScB44P.js";import"./useOnMount-DeHNLZXd.js";import"./useAnimationFrame-CJbIQ794.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DsYUZiZV.js";import"./index-By73rpy1.js";import"./index-wyukhVK-.js";import"./reason-parts-BdeZAc8Z.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-C1ncqkaL.js";import"./with-selector-DRuf0M_r.js";import"./useValueAsRef-DesQEiyj.js";import"./FloatingRootStore-BM1xKx_d.js";import"./useOpenChangeComplete-DzRKlkcP.js";import"./useTransitionStatus-CxXVoRn0.js";import"./useValueChanged-Cp5AqgY1.js";import"./store-CrdniPdT.js";import"./useBaseUiId-8nHb-tA0.js";import"./composite-DrRmP47D.js";import"./inertValue-DXlS1rkW.js";import"./usePopupHandleStore-DkH66gze.js";import"./DialogRoot-Bds7jC3q.js";import"./x-BopvEAqy.js";import"./popover-C2uSUYhe.js";import"./overlay-anchored-CFg8slvj.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-CTBnjZT4.js";import"./safePolygon-DxBAJ0Jh.js";import"./useFocus-By52VOKD.js";import"./FloatingPortalLite-BnpSq7C0.js";import"./usePositioner-HsSXM_wV.js";import"./DirectionContext-XpQRyNOS.js";import"./PopoverPopup-Bf1j8WXz.js";import"./useTriggerFocusGuards-BpiAKEsc.js";import"./useTriggerSwitchTransition-B50ryPDu.js";import"./useAnchoredPopupScrollLock-CcxPpN17.js";import"./ToolbarRootContext-YQaKc-RT.js";import"./PreviewCardPopup-s3Jag0U8.js";import"./use-group-length-CxU6Iz_O.js";import"./useTranslation-CpB5q_vP.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
