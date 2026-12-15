import{j as o,r}from"./iframe-DQPk_lkD.js";/* empty css                      */import{B as v}from"./button-BtrIzyWx.js";import{I as x}from"./input-DYuRf159.js";import{M as h}from"./modal-core-D_d_MLtH.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-NfM7Djde.js";import"./useRender-BB06x5SA.js";import"./useRenderElement-LA8Pw3Xs.js";import"./Indicator-BTEZpdJy.js";import"./cn-a2cGjBH1.js";import"./Button-sr6J85jT.js";import"./useButton-DNfRZ6wq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DIDAU7Ts.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CvPw6crc.js";import"./createLucideIcon-DXBZklMx.js";import"./field-presentation-Dj2sTnJv.js";/* empty css                    */import"./composed-surface-C9IF2Wan.js";import"./dialog-D-1GYTF3.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CmvpA5h-.js";import"./overlay-events-pbEOfAz_.js";import"./as-child-button-DGl2fDNf.js";import"./AlertDialogTrigger-DJqY2sdN.js";import"./DialogTrigger-wylpLiXV.js";import"./useOpenInteractionType-YJ4Bdqcj.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-D6J2Kv-f.js";import"./useOnMount-BQCHLa71.js";import"./useAnimationFrame-3xBXWaCo.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BgyXzVt2.js";import"./index-cy-sKjrC.js";import"./index-4pwmwFHr.js";import"./reason-parts-t_QCZGwm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D1FLO4I3.js";import"./with-selector-DeDTDx8c.js";import"./useValueAsRef-CNGOocKC.js";import"./FloatingRootStore-CYlvn4sa.js";import"./useOpenChangeComplete-DwmugKcd.js";import"./useTransitionStatus-BOa8gnbI.js";import"./useValueChanged-yKvcCFmo.js";import"./store-C0S67cU4.js";import"./useBaseUiId-CVbxfn8b.js";import"./composite-DrRmP47D.js";import"./inertValue-BnkV9ata.js";import"./usePopupHandleStore-Y1AQbBU3.js";import"./DialogRoot-c_NSiDAC.js";import"./x-CumqCwEc.js";import"./popover-BEi5_wjA.js";import"./overlay-anchored-DnNqJ3ea.js";import"./numeric-defaults-DQKumqOc.js";import"./TooltipProvider-XMekdRk-.js";import"./safePolygon-C1pcy4JA.js";import"./useFocus-Bk5_4iTl.js";import"./FloatingPortalLite-CP_leSSQ.js";import"./usePositioner-5gk6vIUB.js";import"./DirectionContext-DcQ9o1pB.js";import"./PopoverPopup-a1T87aMd.js";import"./useTriggerFocusGuards-Bu7OX8Ns.js";import"./useTriggerSwitchTransition-C5jR4iK-.js";import"./useAnchoredPopupScrollLock-C5EqKB60.js";import"./ToolbarRootContext-DzQ0tNVe.js";import"./PreviewCardPopup-B2GDveZX.js";import"./use-group-length-CTj3D5Fx.js";import"./useTranslation-Br7TjGDZ.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
