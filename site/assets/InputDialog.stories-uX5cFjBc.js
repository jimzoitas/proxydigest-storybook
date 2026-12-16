import{j as s,r as c}from"./iframe-8giiUca0.js";/* empty css                      */import{B as v}from"./button-DEp4WlBV.js";import{I as f}from"./input-dialog-B1cWefXu.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-27NY2WGb.js";import"./useRender-7qcEVVOd.js";import"./useRenderElement-D871uJlz.js";import"./Indicator-D0SpAe-x.js";import"./cn-a2cGjBH1.js";import"./Button-CnTbqqkM.js";import"./useButton-Dltlc5pp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CNHB_QkI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BfLcYm-7.js";import"./createLucideIcon-DLX_PaVS.js";/* empty css                            */import"./dialog-Bx3OQOmU.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DXk6lao6.js";import"./overlay-events-D5oTNYUj.js";import"./as-child-button-C5EOo_-A.js";import"./AlertDialogTrigger-C1D8346p.js";import"./DialogTrigger-DtWAz43P.js";import"./useOpenInteractionType-0cRJHwuN.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CiOKA0Ow.js";import"./useOnMount-f8jPDTbI.js";import"./useAnimationFrame-BN2mE4s4.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-D_jgBNT6.js";import"./index-BfjHTeGT.js";import"./index-DYdBnIKW.js";import"./reason-parts-DwrMxe_0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-g1UMCjhE.js";import"./with-selector-DyKZ7KoU.js";import"./useValueAsRef-Bh5pCAVJ.js";import"./FloatingRootStore-C_THYSha.js";import"./useOpenChangeComplete-Sb7yyW82.js";import"./useTransitionStatus-D-9MVNkT.js";import"./useValueChanged-B_kPolvw.js";import"./store-CQQCkQ3M.js";import"./useBaseUiId-DEDWg-gg.js";import"./composite-DrRmP47D.js";import"./inertValue-BPCpLSM2.js";import"./usePopupHandleStore-DN6nhIYI.js";import"./DialogRoot-Bqbwnw5Y.js";import"./x-ChniEzhR.js";import"./input-W4-WwvBh.js";import"./field-presentation-CcXlv4DE.js";/* empty css                    */import"./useTranslation-BsWPXkYw.js";const{expect:y,userEvent:a,waitFor:w,within:o}=__STORYBOOK_MODULE_TEST__;function b(e){const[r,n]=c.useState(e.open),[t,i]=c.useState(e.initialValue);return c.useEffect(()=>n(e.open),[e.open]),c.useEffect(()=>i(e.initialValue),[e.initialValue]),s.jsxs("div",{className:"pf-story-regular-stack",children:[s.jsx(v,{onClick:()=>n(!0),children:"Rename formula"}),s.jsx(f,{...e,open:r,initialValue:t,onOpenChange:l=>{n(l),e.onOpenChange(l)},onConfirm:async l=>{await e.onConfirm(l),i(l)}}),s.jsxs("p",{role:"status",className:"pf-story-note",children:["Saved name: ",t||"none"]})]})}const ke={title:"Components/Overlays/Input Dialog",component:f,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Controlled single-text dialog used for renaming. Each opening resets the draft from initialValue. Enter confirms the trimmed text unless Shift is held. A blank value cannot be saved. While an async save is pending, the dialog disables its controls and blocks dismissal. Success closes the dialog and restores focus to the opener. Failure keeps the draft for retry."}}},args:{open:!1,initialValue:"Oat drink",title:"Rename formula",placeholder:"Formula name",confirmLabel:"Save name",cancelLabel:"Cancel",onConfirm:()=>{},onOpenChange:()=>{}},argTypes:{open:{control:"boolean"},initialValue:{control:"text"},title:{control:"text"},placeholder:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},onConfirm:{action:"name confirmed"},onOpenChange:{action:"open changed"}},render:e=>s.jsx(b,{...e})},m={},p={args:{initialValue:""}},d={args:{title:void 0,placeholder:void 0,confirmLabel:void 0,cancelLabel:void 0}},u={play:async({canvasElement:e})=>{const r=o(e),n=r.getByRole("button",{name:"Rename formula"});await a.click(n);const t=o(await o(document.body).findByRole("dialog")),i=t.getByRole("textbox",{name:"Rename formula"});await a.clear(i),await a.type(i,"   "),await y(t.getByRole("button",{name:"Save name"})).toBeDisabled(),await a.type(i,"Barley drink  {Enter}"),await w(()=>y(r.getByRole("status")).toHaveTextContent("Saved name: Barley drink")),await y(n).toHaveFocus()}},g={play:async({canvasElement:e})=>{const n=o(e).getByRole("button",{name:"Rename formula"});await a.click(n);let t=o(await o(document.body).findByRole("dialog"));await a.clear(t.getByRole("textbox")),await a.type(t.getByRole("textbox"),"Unsaved name"),await a.click(t.getByRole("button",{name:"Cancel"})),await a.click(n),t=o(await o(document.body).findByRole("dialog")),await y(t.getByRole("textbox")).toHaveValue("Oat drink"),await a.click(t.getByRole("button",{name:"Cancel"}))}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
