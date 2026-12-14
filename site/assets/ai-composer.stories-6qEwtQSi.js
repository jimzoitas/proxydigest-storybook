import{j as e,r as m}from"./iframe-i6MhiFmr.js";import{A as v,a as B,b as C}from"./ai-composer-D7qBrtHy.js";import{P as R,a as E,b as k}from"./prompt-input-C3cSOuEa.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-BXMJlvxZ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-D_gPABzV.js";import"./indicator-DizhcI84.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BefzQ3lt.js";import"./useButton-I8cm330z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-qt-2j0HM.js";import"./useRenderElement-DEUxJ01l.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CXdxXfFv.js";import"./createLucideIcon-B0jLMITO.js";import"./square-DZw2Z9_3.js";import"./arrow-up-BvSGZOwD.js";import"./select-B6zQ-qQh.js";/* empty css                    */import"./chevron-down-1_G9d_wZ.js";import"./floating-BNEmHnI0.js";import"./check-4Wya3u96.js";import"./icon-CS9rIg36.js";import"./SelectSeparator-F4zS07oA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CQpWOaqb.js";import"./reason-parts-SzwBIZPd.js";import"./FloatingRootStore-CwOAcSS5.js";import"./useOpenChangeComplete-DODbWNlg.js";import"./index-BAMbBy-A.js";import"./index-C-_TaBGm.js";import"./useAnimationFrame-BbYp5k4A.js";import"./useOnMount-B3WsoRBk.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-n0eYyWf3.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BofqVeyE.js";import"./with-selector-CUMX5_9m.js";import"./useTimeout-COJ1QIy3.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BNVEEc9Q.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DS_YlGlY.js";import"./useValueAsRef-BWz2dVya.js";import"./useSetFieldFocused-C_pAfgA5.js";import"./useBaseUiId-CQxdFwWv.js";import"./getPseudoElementBounds-Cuc3VwNT.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C9B2t9SU.js";import"./useOpenInteractionType-D5Ip4UbL.js";import"./useTypeahead-CZBjwCPz.js";import"./inertValue-B9C81SgQ.js";import"./CompositeList-DetBHp-D.js";import"./useCompositeListItem-D3F5zxWy.js";import"./usePositioner-BWPf2C92.js";import"./DirectionContext-DA4HGf3-.js";import"./useAnchoredPopupScrollLock-IQmdn-T0.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Citmf9SN.js";import"./composite-DrRmP47D.js";import"./CSPContext-Dg7R9UNL.js";import"./sparkles-2EdF5L8j.js";import"./text-5nCAQwHW.js";import"./useRender-CryY0McL.js";import"./paperclip-DaALvf5h.js";import"./plus-BgR1k10e.js";import"./book-open-_Apc9vUY.js";import"./book-DIcUZgZm.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-C_LM71dW.js";import"./TooltipProvider-BeSksmg8.js";import"./store-D7AvrXKW.js";import"./safePolygon-I8aT1HhO.js";import"./useFocus-C80RStvH.js";import"./usePopupHandleStore-CNF1s_tK.js";import"./FloatingPortalLite-CHGyyRED.js";import"./textarea-D6QAOLiw.js";import"./menu-parts-Clqegzwx.js";import"./chevron-right-BR61BI1Y.js";import"./circle-BhPVtg9Q.js";import"./MenuSubmenuTrigger-BOY2JPz8.js";import"./useTriggerSwitchTransition-CpbNz1ZG.js";import"./getHighlightReason-B7Zbpnrf.js";import"./Separator-16uYAOJU.js";import"./input-DVP1iuD4.js";import"./Input-CT_D6bN8.js";import"./MenuList-CEUnJ4fW.js";import"./CompositeItem-B-idoFjj.js";import"./useCompositeItem-C63ECogV.js";import"./useTriggerFocusGuards-QgB_khAp.js";import"./filter-BgXkBztf.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BMCd0CGK.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
