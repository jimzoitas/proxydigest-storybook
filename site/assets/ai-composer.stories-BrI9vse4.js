import{j as e,r as m}from"./iframe-QA_uH5ti.js";import{A as v,a as B,b as C}from"./ai-composer-CTdDAfWN.js";import{P as R,a as E,b as k}from"./prompt-input-ewo-CslF.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CfqYBIHa.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DftKAmu7.js";import"./indicator-C3XXVhw_.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BM318uSE.js";import"./useButton-DULcxPk2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B6jtr4uM.js";import"./useRenderElement-KWb7kbHj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DdaUUCN2.js";import"./createLucideIcon-C3HJnK86.js";import"./square-BAK9_tlO.js";import"./arrow-up-BTmyAoth.js";import"./select-CqvowB0U.js";/* empty css                    */import"./chevron-down-BaPaiYgq.js";import"./floating-BNEmHnI0.js";import"./check-CmlKEwEa.js";import"./icon-BCi2Cww5.js";import"./SelectSeparator-Bd2TrC3i.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CFwPIYXq.js";import"./reason-parts-CXwUG9Zh.js";import"./FloatingRootStore-Dy9eYE6r.js";import"./useOpenChangeComplete-GLU7WWyb.js";import"./index-DcivGqGb.js";import"./index-BRi4IfvX.js";import"./useAnimationFrame-D2VCA1Sk.js";import"./useOnMount-Dfaujq5s.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-VZOlHBrS.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DYEKQTXb.js";import"./with-selector-b5ioj3Le.js";import"./useTimeout-DIFyUuCx.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cy4aUdn6.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CRbIzgmT.js";import"./useValueAsRef-DJtOfgo9.js";import"./useSetFieldFocused-CY8OZwrU.js";import"./useBaseUiId-DnBRXq-4.js";import"./getPseudoElementBounds-BuAUCDBY.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-OZqZjjIl.js";import"./useOpenInteractionType-wPoPcz80.js";import"./useTypeahead-o6FdcJGJ.js";import"./inertValue-CnLGZ1Vx.js";import"./CompositeList-C0WEFUbG.js";import"./useCompositeListItem-DXvQnxqu.js";import"./usePositioner-C17let4o.js";import"./DirectionContext-DTKz_Co1.js";import"./useAnchoredPopupScrollLock-Bb_Vv-OH.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DIJdO99u.js";import"./composite-DrRmP47D.js";import"./CSPContext-BL7LYkPi.js";import"./sparkles-BRGnzuc0.js";import"./text-Bv80NlY2.js";import"./useRender-B9h78jZw.js";import"./paperclip-S01L37KN.js";import"./plus-B88UlV5V.js";import"./book-open-CSH0ez0n.js";import"./book-DEYzCxw9.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DygNQnt5.js";import"./TooltipProvider-D52bxFSD.js";import"./store-DAzCLES7.js";import"./safePolygon-CWIlHljm.js";import"./useFocus-C2mK4BDQ.js";import"./usePopupHandleStore-QAhy7q_r.js";import"./FloatingPortalLite-DHh77jDt.js";import"./textarea-D8_YCZ7U.js";import"./menu-parts-B-ioZC2b.js";import"./chevron-right-DivspyGD.js";import"./circle-CTQm7kzE.js";import"./MenuSubmenuTrigger-C2JDBpI2.js";import"./useTriggerSwitchTransition-JiYm8lXp.js";import"./getHighlightReason-DvO4DSaL.js";import"./Separator-CAuflOVY.js";import"./input-NhKpET84.js";import"./Input-CqzUEMsO.js";import"./MenuList-BdPSyMI5.js";import"./CompositeItem-B0K0H4tj.js";import"./useCompositeItem-O2PwA4Rz.js";import"./useTriggerFocusGuards-C1my4hwE.js";import"./filter-M-glWZzZ.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-Bi0Lp44H.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};const Ct=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Ct as __namedExportsOrder,Bt as default};
