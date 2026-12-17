import{j as e,r as m}from"./iframe-DNGbE1LD.js";import{A as v,a as B,b as C}from"./ai-composer-By5aNQR9.js";import{P as R,a as E,b as k}from"./prompt-input-CBosuX9V.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DV9qSyZr.js";import"./preload-helper-PPVm8Dsz.js";import"./button-0HgY8KZt.js";import"./indicator-Bn-3GNxY.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-jqU5aoF3.js";import"./useButton-DRxfknKv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BKkh4FrF.js";import"./useRenderElement-BU5eSnX0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DYegykAa.js";import"./createLucideIcon-CG0royjr.js";import"./square-Dx0niH2q.js";import"./arrow-up-Ck5Hmc_m.js";import"./select-DEmADd3Y.js";/* empty css                    */import"./chevron-down-DH2YOu58.js";import"./floating-BNEmHnI0.js";import"./check-DRilzqbI.js";import"./icon-BHp0B15f.js";import"./SelectSeparator-_XhsK3nP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-5TqdTlrT.js";import"./reason-parts-TrAE7qLO.js";import"./FloatingRootStore-C3hxUQw-.js";import"./useOpenChangeComplete-Cp1Bf1og.js";import"./index-B22kCPBp.js";import"./index-DPFjA0pr.js";import"./useAnimationFrame-phmEvV0_.js";import"./useOnMount-COy-Y2DG.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-D6HwXnDo.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D07FUeZw.js";import"./with-selector-BoAQouZ1.js";import"./useTimeout-g5d6-SBu.js";import"./useTransitionStatus-CtQ-HSPu.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BSkPUjc4.js";import"./useValueAsRef-CjDRhE-R.js";import"./useSetFieldFocused-CxkpxAr-.js";import"./useBaseUiId-C4ffB2c5.js";import"./getPseudoElementBounds-o1NO96lI.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Dd8WnPO7.js";import"./useOpenInteractionType-Sutm94Zu.js";import"./useTypeahead-B3Joyvh_.js";import"./inertValue-D5oyfrrI.js";import"./CompositeList-BDntkHgD.js";import"./useCompositeListItem-k5nP5fcs.js";import"./usePositioner-CV3pICWF.js";import"./DirectionContext-uT4LEA0a.js";import"./useAnchoredPopupScrollLock-D7sC2kZk.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-N28Ly9GM.js";import"./composite-DrRmP47D.js";import"./CSPContext-7_PeOHE1.js";import"./sparkles-D_gjA4Hx.js";import"./text-DzFyi3cf.js";import"./tooltip-w89b53fW.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BPc0bhb2.js";import"./store-DA_P7tTn.js";import"./safePolygon-Bu-vTm4Z.js";import"./useFocus-CzswGqjN.js";import"./usePopupHandleStore-DiMQnzMs.js";import"./FloatingPortalLite-CO2HQfSb.js";import"./useRender-s5bscHHD.js";import"./paperclip-BnAOUrA1.js";import"./plus-FhY33E4N.js";import"./book-open-Bm1Xrl74.js";import"./book-BOyGU9jU.js";import"./textarea-D3VlQqnO.js";import"./menu-parts-NhYgzmi3.js";import"./chevron-right-BPpbBU3m.js";import"./circle-CGcYobst.js";import"./MenuSubmenuTrigger-euEvcPvx.js";import"./useTriggerSwitchTransition-BXtNQRQr.js";import"./getHighlightReason-lyyVttzM.js";import"./Separator-6aPeUzb1.js";import"./input-DaE1FuG0.js";import"./Input-D99_Ss88.js";import"./MenuList-XJsSKjuS.js";import"./CompositeItem-3trpVE5G.js";import"./useCompositeItem-yrD0cw7C.js";import"./useTriggerFocusGuards-DrhNAPRK.js";import"./filter-B7rUlBn7.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CxgA_XWT.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
