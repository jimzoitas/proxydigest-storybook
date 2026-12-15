import{j as e,r as m}from"./iframe-q0WhMuJd.js";import{A as v,a as B,b as C}from"./ai-composer-Cw1EmjAL.js";import{P as R,a as E,b as k}from"./prompt-input-DlBY-m8o.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DAuFszbU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BJOW6vml.js";import"./indicator-RIK5uK-J.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-e-iYZW9X.js";import"./useButton-BE9lIOfk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-ZAIUo9gj.js";import"./useRenderElement-BNez6mGm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dr8ajjn6.js";import"./createLucideIcon-B6Bqyevd.js";import"./square-Bjo0mfbt.js";import"./arrow-up-DvkSYqVP.js";import"./select-u0UwkLPZ.js";/* empty css                    */import"./chevron-down-ClV1moSk.js";import"./floating-BNEmHnI0.js";import"./check-BM14j_Kz.js";import"./icon-BFDgq2cU.js";import"./SelectSeparator-D79YCOck.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-QOJN4tEY.js";import"./reason-parts-BApRw-7F.js";import"./FloatingRootStore-DDVu3xzn.js";import"./useOpenChangeComplete-DFI2w5Ja.js";import"./index-CQNygJfV.js";import"./index-BM6qMXs5.js";import"./useAnimationFrame-BMx7XtIl.js";import"./useOnMount-D_fyzMOM.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BndZaRuA.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-aUSE7rvp.js";import"./with-selector-DekU50WY.js";import"./useTimeout-h-atwNiu.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BCZCHHV2.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DeuBmxKT.js";import"./useValueAsRef-DqQEw2Jk.js";import"./useSetFieldFocused-Bx3ybpUn.js";import"./useBaseUiId-Ba44lrUY.js";import"./getPseudoElementBounds-DN3l4xGR.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B-E6eZMM.js";import"./useOpenInteractionType-C67Z91u4.js";import"./useTypeahead-CQY55PrG.js";import"./inertValue-DxQrpCx0.js";import"./CompositeList-lisMs2Xt.js";import"./useCompositeListItem-C_eY4fSd.js";import"./usePositioner-BYu3euXx.js";import"./DirectionContext-kptREd4i.js";import"./useAnchoredPopupScrollLock-BaJL8unI.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DztKt7Xx.js";import"./composite-DrRmP47D.js";import"./CSPContext-CY5wIhVJ.js";import"./sparkles-CX2Mt92Z.js";import"./text-ycSJslq2.js";import"./tooltip-DOy48C3O.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-zX93iRbG.js";import"./store-CIOaRZ9Q.js";import"./safePolygon-C89XfYZP.js";import"./useFocus-BLaI9yyM.js";import"./usePopupHandleStore-CvsGHaDY.js";import"./FloatingPortalLite-P6RY5toE.js";import"./useRender-ppjRKn2R.js";import"./paperclip-bBhHWeZN.js";import"./plus-CBJlBjDN.js";import"./book-open-BMmWzxRH.js";import"./book-C3CDlyYN.js";import"./textarea-C63Kr3hc.js";import"./menu-parts-DO9JAvgX.js";import"./chevron-right-OjFJW9hE.js";import"./circle-DAZF7dxA.js";import"./MenuSubmenuTrigger-BPutSYAg.js";import"./useTriggerSwitchTransition-eJUJqGRg.js";import"./getHighlightReason-Dsf8Fi9X.js";import"./Separator-DXzPtRgT.js";import"./input-whb4UiVJ.js";import"./Input-CBqSCnrE.js";import"./MenuList-vn83cCxn.js";import"./CompositeItem-Bf4KiNR1.js";import"./useCompositeItem-CW2nQZhe.js";import"./useTriggerFocusGuards-PKv1Fg0U.js";import"./filter-DrWblLCL.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DwSK_g9j.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
