import{j as s,r as c}from"./iframe-CCD7yW7m.js";/* empty css                      */import{B as v}from"./button-B7qDe7oW.js";import{I as f}from"./input-dialog-dOK2JXCX.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-1crwLoVa.js";import"./useRender-edJbQRi8.js";import"./useRenderElement-C6JOu2sW.js";import"./Indicator-C_u0sexD.js";import"./cn-a2cGjBH1.js";import"./Button-FzORksrz.js";import"./useButton-OgavLgYL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BPw-S6sC.js";import"./createLucideIcon-o2Gsw-4W.js";/* empty css                            */import"./dialog-CyGfGcWU.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-ChPSc-33.js";import"./overlay-events-keLBN2t4.js";import"./as-child-button-CPgnlxA6.js";import"./AlertDialogTrigger-CT73evsd.js";import"./DialogTrigger-Dt4h9htK.js";import"./useOpenInteractionType-7aXP3oEi.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CaNRHT8j.js";import"./useOnMount-CESId2e0.js";import"./useAnimationFrame-CmZA4fLQ.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DLRXfLhv.js";import"./index-BVd_80gc.js";import"./index-EMCozEzO.js";import"./reason-parts-DLl43Bcy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D5IFsZ75.js";import"./with-selector-EIRVA5Bb.js";import"./useValueAsRef-wovJ5DUe.js";import"./FloatingRootStore-D_zeIpzC.js";import"./useOpenChangeComplete-DZOqWCdG.js";import"./useTransitionStatus-CfjW_Fn2.js";import"./useValueChanged-Derkazf3.js";import"./store-DhkPVDBC.js";import"./useBaseUiId-CTilaqLr.js";import"./composite-DrRmP47D.js";import"./inertValue-B61LVso7.js";import"./usePopupHandleStore-jJCzXYO7.js";import"./DialogRoot-D7fZASZp.js";import"./x-CXFn8myU.js";import"./input-C93sBGqg.js";import"./field-presentation-Ce0L8f-M.js";/* empty css                    */import"./useTranslation-CIZ4uD_l.js";const{expect:y,userEvent:a,waitFor:w,within:o}=__STORYBOOK_MODULE_TEST__;function b(e){const[r,n]=c.useState(e.open),[t,i]=c.useState(e.initialValue);return c.useEffect(()=>n(e.open),[e.open]),c.useEffect(()=>i(e.initialValue),[e.initialValue]),s.jsxs("div",{className:"pf-story-regular-stack",children:[s.jsx(v,{onClick:()=>n(!0),children:"Rename formula"}),s.jsx(f,{...e,open:r,initialValue:t,onOpenChange:l=>{n(l),e.onOpenChange(l)},onConfirm:async l=>{await e.onConfirm(l),i(l)}}),s.jsxs("p",{role:"status",className:"pf-story-note",children:["Saved name: ",t||"none"]})]})}const ke={title:"Components/Overlays/Input Dialog",component:f,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Controlled single-text dialog used for renaming. Each opening resets the draft from initialValue. Enter confirms the trimmed text unless Shift is held. A blank value cannot be saved. While an async save is pending, the dialog disables its controls and blocks dismissal. Success closes the dialog and restores focus to the opener. Failure keeps the draft for retry."}}},args:{open:!1,initialValue:"Oat drink",title:"Rename formula",placeholder:"Formula name",confirmLabel:"Save name",cancelLabel:"Cancel",onConfirm:()=>{},onOpenChange:()=>{}},argTypes:{open:{control:"boolean"},initialValue:{control:"text"},title:{control:"text"},placeholder:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},onConfirm:{action:"name confirmed"},onOpenChange:{action:"open changed"}},render:e=>s.jsx(b,{...e})},m={},p={args:{initialValue:""}},d={args:{title:void 0,placeholder:void 0,confirmLabel:void 0,cancelLabel:void 0}},u={play:async({canvasElement:e})=>{const r=o(e),n=r.getByRole("button",{name:"Rename formula"});await a.click(n);const t=o(await o(document.body).findByRole("dialog")),i=t.getByRole("textbox",{name:"Rename formula"});await a.clear(i),await a.type(i,"   "),await y(t.getByRole("button",{name:"Save name"})).toBeDisabled(),await a.type(i,"Barley drink  {Enter}"),await w(()=>y(r.getByRole("status")).toHaveTextContent("Saved name: Barley drink")),await y(n).toHaveFocus()}},g={play:async({canvasElement:e})=>{const n=o(e).getByRole("button",{name:"Rename formula"});await a.click(n);let t=o(await o(document.body).findByRole("dialog"));await a.clear(t.getByRole("textbox")),await a.type(t.getByRole("textbox"),"Unsaved name"),await a.click(t.getByRole("button",{name:"Cancel"})),await a.click(n),t=o(await o(document.body).findByRole("dialog")),await y(t.getByRole("textbox")).toHaveValue("Oat drink"),await a.click(t.getByRole("button",{name:"Cancel"}))}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    initialValue: ""
  }
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined,
    placeholder: undefined,
    confirmLabel: undefined,
    cancelLabel: undefined
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: "Rename formula"
    });
    await userEvent.click(trigger);
    const dialog = within(await within(document.body).findByRole("dialog"));
    const input = dialog.getByRole("textbox", {
      name: "Rename formula"
    });
    await userEvent.clear(input);
    await userEvent.type(input, "   ");
    await expect(dialog.getByRole("button", {
      name: "Save name"
    })).toBeDisabled();
    await userEvent.type(input, "Barley drink  {Enter}");
    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("Saved name: Barley drink"));
    await expect(trigger).toHaveFocus();
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: "Rename formula"
    });
    await userEvent.click(trigger);
    let dialog = within(await within(document.body).findByRole("dialog"));
    await userEvent.clear(dialog.getByRole("textbox"));
    await userEvent.type(dialog.getByRole("textbox"), "Unsaved name");
    await userEvent.click(dialog.getByRole("button", {
      name: "Cancel"
    }));
    await userEvent.click(trigger);
    dialog = within(await within(document.body).findByRole("dialog"));
    await expect(dialog.getByRole("textbox")).toHaveValue("Oat drink");
    await userEvent.click(dialog.getByRole("button", {
      name: "Cancel"
    }));
  }
}`,...g.parameters?.docs?.source}}};const Ce=["Playground","EmptyInitialValue","LocalizedDefaults","TrimAndConfirm","CancelDiscardsDraft"];export{g as CancelDiscardsDraft,p as EmptyInitialValue,d as LocalizedDefaults,m as Playground,u as TrimAndConfirm,Ce as __namedExportsOrder,ke as default};
