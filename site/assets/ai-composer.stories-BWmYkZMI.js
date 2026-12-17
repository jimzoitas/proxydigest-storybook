import{j as e,r as m}from"./iframe-BjvWPnyK.js";import{A as v,a as B,b as C}from"./ai-composer-DHZ0cfoX.js";import{P as R,a as E,b as k}from"./prompt-input-DH23gorf.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DYh31K_s.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C8-76J7l.js";import"./indicator-VOCtbZuP.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Cx8JiHJ9.js";import"./useButton-D4TaSAup.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Jypue9m7.js";import"./useRenderElement-CUxYBNVD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Di1N_ncT.js";import"./createLucideIcon-Cst-62XH.js";import"./square-DT1dV_ly.js";import"./arrow-up-Dqj9pr1Y.js";import"./select-Cj__uebc.js";/* empty css                    */import"./chevron-down-CCuzZkPw.js";import"./floating-BNEmHnI0.js";import"./check-NXqIVrE-.js";import"./icon-DVV1paQk.js";import"./SelectSeparator-C5uLfdrU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DahDW1rZ.js";import"./reason-parts-DmR8x-tc.js";import"./FloatingRootStore-BJ3RDSmT.js";import"./useOpenChangeComplete-B0mV3NUQ.js";import"./index-BR426Zdn.js";import"./index-BNIh_lgU.js";import"./useAnimationFrame-KE0rP50r.js";import"./useOnMount-QWsl7amc.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CXZSuGts.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Csep_xQR.js";import"./with-selector-BfxszuUV.js";import"./useTimeout-CG8Utu8N.js";import"./useTransitionStatus-C9Ma2ERp.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-YVlhgD7R.js";import"./useValueAsRef-Bpk55vz3.js";import"./useSetFieldFocused-CHdleSgQ.js";import"./useBaseUiId-BxgKKo5T.js";import"./getPseudoElementBounds-BqI-7waA.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CCLhPkH7.js";import"./useOpenInteractionType-B_c1pxD5.js";import"./useTypeahead-CB5Txu0T.js";import"./inertValue-dwsUwOpw.js";import"./CompositeList-Q3GRf3MI.js";import"./useCompositeListItem-RR3sZueb.js";import"./usePositioner-DZCb8KGW.js";import"./DirectionContext-CiXpF0HC.js";import"./useAnchoredPopupScrollLock-BnI-olqs.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BN0baKtO.js";import"./composite-DrRmP47D.js";import"./CSPContext-BKqlIFhn.js";import"./sparkles-BU31seN_.js";import"./text-DOAx6LA4.js";import"./tooltip-DqgxgOiY.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DXJle5Rn.js";import"./store-BYvbM3Jq.js";import"./safePolygon-CGDnFCJy.js";import"./useFocus-DeqVpcQJ.js";import"./usePopupHandleStore-D2Mi7w5A.js";import"./FloatingPortalLite-B5nuJI0h.js";import"./useRender-5hwJWj-m.js";import"./paperclip-5tlYJn4d.js";import"./plus-CmazR49c.js";import"./book-open-Bnj9S0IK.js";import"./book-BatovCrc.js";import"./textarea-DJQYzCgo.js";import"./menu-parts-Cf9k433i.js";import"./chevron-right-D7k8mU-8.js";import"./circle-rNNbTxvE.js";import"./MenuSubmenuTrigger-B56pysGH.js";import"./useTriggerSwitchTransition-DjIxh34m.js";import"./getHighlightReason-CqA7S6Mp.js";import"./Separator-H4a7VefF.js";import"./input-Eo9XdolJ.js";import"./Input-D6SOjwpW.js";import"./MenuList-B4XtEPl0.js";import"./CompositeItem-CdMSSL5-.js";import"./useCompositeItem-B123uHAJ.js";import"./useTriggerFocusGuards-CLjJVQEZ.js";import"./filter-BKveWyUy.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-96OO1hYE.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
