import{j as e,r as m}from"./iframe-CtVhrnIN.js";import{A as v,a as B,b as C}from"./ai-composer-Ds4jinFW.js";import{P as R,a as E,b as k}from"./prompt-input-BM5T_RYw.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-ygOrGdNh.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Co9t5n7T.js";import"./indicator-Krl_5YUU.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-i2YxXeEM.js";import"./useButton-DiCPZDVi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D8cr1aQ2.js";import"./useRenderElement-BBZ9Lunu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BC566kFP.js";import"./createLucideIcon-OugvbQ-O.js";import"./square-DXrw-Iue.js";import"./arrow-up-Dt6k-9FV.js";import"./select-DF6ElMO9.js";/* empty css                    */import"./chevron-down-Dr2Jk4Nd.js";import"./floating-BNEmHnI0.js";import"./check-CnvXW9uX.js";import"./icon-D6DVAdNM.js";import"./SelectSeparator-BSYjZpl3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-yjH6b07f.js";import"./reason-parts-C5psDnsI.js";import"./FloatingRootStore-AmuHUxfh.js";import"./useOpenChangeComplete-Db8kdGlr.js";import"./index-Cmhd5Xag.js";import"./index-o7_IAX6Q.js";import"./useAnimationFrame-k466lnBk.js";import"./useOnMount-CmXzTlEt.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-B-aI_uyE.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CGEKviYi.js";import"./with-selector-BKohxYAz.js";import"./useTimeout-CU55axPK.js";import"./useTransitionStatus-DxYXsUJs.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DMKjLMVe.js";import"./useValueAsRef-thjN-Jbx.js";import"./useSetFieldFocused-BcI6vW_O.js";import"./useBaseUiId-z7Hp2rrY.js";import"./getPseudoElementBounds-gnSNPeXK.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-QuN8NWf3.js";import"./useOpenInteractionType-CZFZ2rRw.js";import"./useTypeahead-DMjhtUFp.js";import"./inertValue-DEgGZzNL.js";import"./CompositeList-B5BsJhqU.js";import"./useCompositeListItem-CSei2EYC.js";import"./usePositioner-DIrOMIhL.js";import"./DirectionContext-MxIGTBuT.js";import"./useAnchoredPopupScrollLock-B6UFgePt.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-792nmmtK.js";import"./composite-DrRmP47D.js";import"./CSPContext-SZQvHHxq.js";import"./sparkles-DehmN5f1.js";import"./text-L2Q-3E6i.js";import"./tooltip-BMgqp5vF.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DOPizatg.js";import"./store-B67G2muQ.js";import"./safePolygon-CobPFG8n.js";import"./useFocus-DPkPeS4g.js";import"./usePopupHandleStore-BhAdkpOb.js";import"./FloatingPortalLite-CQy3PSfY.js";import"./useRender-gLB9qb_-.js";import"./paperclip-BFjG2IuK.js";import"./plus-CelruzL3.js";import"./book-open-BZP_u0RR.js";import"./book-BYmF6g-_.js";import"./textarea-B0D4PTjl.js";import"./menu-parts-Bk4-T34G.js";import"./chevron-right-DAWmV8d_.js";import"./circle-upJObRcM.js";import"./MenuSubmenuTrigger-J8SlQYJW.js";import"./useTriggerSwitchTransition-B9jnAv0G.js";import"./getHighlightReason-Dsn5D3z7.js";import"./Separator-DMIxm0MX.js";import"./input-Bwy5tFAt.js";import"./Input-B4mLqKtN.js";import"./MenuList-J7IW8v5m.js";import"./CompositeItem-CccIKZe5.js";import"./useCompositeItem-BlSewwEH.js";import"./useTriggerFocusGuards-M95xaIbY.js";import"./filter-LF5F79AD.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-lIyE4U4T.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
