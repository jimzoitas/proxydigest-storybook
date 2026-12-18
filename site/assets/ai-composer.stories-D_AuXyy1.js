import{j as e,r as m}from"./iframe-BmFy8gx5.js";import{A as v,a as B,b as C}from"./ai-composer-CMB2VwTM.js";import{P as R,a as E,b as k}from"./prompt-input-7T5b6Klu.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-C-Tyd7C7.js";import"./preload-helper-PPVm8Dsz.js";import"./button-6UN_nTRw.js";import"./indicator-DaNd4zX9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BEI8A76w.js";import"./useButton-D27Z3OPS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CMpXMOSj.js";import"./useRenderElement-BRUWmUsH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BM-vnDPm.js";import"./createLucideIcon-DdAF4A4O.js";import"./square-B4IrGfHY.js";import"./arrow-up-D6cVz9Of.js";import"./select-ByCyT_DW.js";/* empty css                    */import"./chevron-down-DKu55KUe.js";import"./floating-BNEmHnI0.js";import"./check-CKaGoZhB.js";import"./icon-1YapQuts.js";import"./SelectSeparator-bADEgQmP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-D6Jucy0C.js";import"./reason-parts-Chyi0V44.js";import"./FloatingRootStore-H7qyCmbS.js";import"./useOpenChangeComplete-jlh0XFma.js";import"./index-C0HSthtJ.js";import"./index-Bl0Mu4Nq.js";import"./useAnimationFrame-DJZ-Hyvf.js";import"./useOnMount-BomyEwcx.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-XvlN-JED.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-3ar1Hagy.js";import"./with-selector-CDNp6q0B.js";import"./useTimeout-CssjjJGf.js";import"./useTransitionStatus-Cy6IttdT.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BYdBo8zx.js";import"./useValueAsRef-BJ_y1Q__.js";import"./useSetFieldFocused-Ba4IRims.js";import"./useBaseUiId-C8bLMbVc.js";import"./getPseudoElementBounds-DVmHxajL.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BtNHf73Z.js";import"./useOpenInteractionType-BWk5PnIl.js";import"./useTypeahead-Daa1yos1.js";import"./inertValue-DGzx0XV9.js";import"./CompositeList-C-YaDED7.js";import"./useCompositeListItem-C0_aogyM.js";import"./usePositioner-BhJhsC1_.js";import"./DirectionContext-BZDtEjic.js";import"./useAnchoredPopupScrollLock-Cp6rWloy.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CKQCJuKM.js";import"./composite-DrRmP47D.js";import"./CSPContext-qXGxpA03.js";import"./sparkles-D4UIyfUR.js";import"./text-Cxt5YAAw.js";import"./tooltip-DAYlkEZj.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CQhoald4.js";import"./store-CUd645-I.js";import"./safePolygon-Cf6fROb1.js";import"./useFocus--awnJvLy.js";import"./usePopupHandleStore-vh2OUiQT.js";import"./FloatingPortalLite-D_5Htb0x.js";import"./useRender-C1RI1sQf.js";import"./paperclip-3VNp7-D0.js";import"./plus-CjK2LuD3.js";import"./book-open-DcGA2x6b.js";import"./book-CUHZIjyD.js";import"./textarea-CZ0dexTc.js";import"./menu-parts-JLPh5VAj.js";import"./chevron-right-CVHJREJj.js";import"./circle-DSrm3QKz.js";import"./MenuSubmenuTrigger-XwlckulK.js";import"./useTriggerSwitchTransition-CtWKcz9k.js";import"./getHighlightReason-DcE1WVLb.js";import"./Separator-DTn14vV0.js";import"./input-DZxQFM8C.js";import"./Input-rPcfs6dJ.js";import"./MenuList-DPGDPg87.js";import"./CompositeItem-CY0mZoP1.js";import"./useCompositeItem-BhZzpmMW.js";import"./useTriggerFocusGuards-BsfKUEfr.js";import"./filter-CVdWtTl9.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-Yraz4FPB.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <HomeControlsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const overlays = within(canvasElement.ownerDocument.body);
    const message = canvas.getByRole("textbox", {
      name: "Message"
    });
    const send = canvas.getByRole("button", {
      name: labels.send
    });
    await expect(send).toBeDisabled();
    await userEvent.type(message, "Draft a recipe");
    await expect(send).toBeEnabled();
    // Portable stories run without a rendered stylesheet in jsdom.
    if (canvasElement.ownerDocument.fonts) {
      await expect(getComputedStyle(send).backgroundImage).toContain("linear-gradient(");
    }
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await expect(await overlays.findByRole("menuitem", {
      name: "Upload a file"
    })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const select = canvas.getByRole("combobox", {
      name: "Select an agent"
    });
    await userEvent.click(select);
    await userEvent.click(await overlays.findByRole("option", {
      name: "Regulatory"
    }));
    await expect(select).toHaveTextContent("Regulatory");
    await expect(message).toHaveValue("Draft a recipe");
    await userEvent.click(send);
    const stop = await canvas.findByRole("button", {
      name: labels.stop
    });
    await expect(message).toHaveValue("");
    await userEvent.click(stop);
    await expect(canvas.getByRole("button", {
      name: labels.send
    })).toBeDisabled();
  }
}`,...b.parameters?.docs?.source}}};const Bt=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Bt as __namedExportsOrder,ht as default};
