import{j as e,r as m}from"./iframe-B7IXMWwg.js";import{A as v,a as B,b as C}from"./ai-composer-DZHRIjz7.js";import{P as R,a as E,b as k}from"./prompt-input-4Q2Jyrus.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DeQ6P8de.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CX6TKknx.js";import"./indicator-Dy15T6wg.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CTlnC0G_.js";import"./useButton-BjxGNfbt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dz4mrs7I.js";import"./useRenderElement-CqUEyVHp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-WCiwWXO5.js";import"./createLucideIcon-BasYUFmS.js";import"./square-B8peN1H_.js";import"./arrow-up-CdHMab7o.js";import"./select-D4wSKFmW.js";/* empty css                    */import"./chevron-down-BpU-ijxo.js";import"./floating-BNEmHnI0.js";import"./check-qw--Dt8h.js";import"./icon-BWw2z6c9.js";import"./SelectSeparator-DkSWobOn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-D_Mv3suH.js";import"./reason-parts-DfEDQ4pH.js";import"./FloatingRootStore-tfsrM9_y.js";import"./useOpenChangeComplete-BA6poHOd.js";import"./index-Bq5H0S8f.js";import"./index-CMbNDnbA.js";import"./useAnimationFrame-A0KrBL7n.js";import"./useOnMount-B6H1YElu.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BeAJZISV.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DDv5TfVw.js";import"./with-selector-CTXqf21p.js";import"./useTimeout-mrhg2LMr.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CCn15hfg.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CZbdfj3R.js";import"./useValueAsRef-CWQE_d3t.js";import"./useLabelableId-hx31X1sR.js";import"./useBaseUiId-CZXOX6yR.js";import"./getPseudoElementBounds-CPmFVMGq.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DgNTcbeq.js";import"./useOpenInteractionType-BsRzFlAH.js";import"./useTypeahead-BPmB1AeR.js";import"./inertValue-C4lxd5IC.js";import"./CompositeList-Wxg_CY4c.js";import"./useCompositeListItem-Dlj0qHb9.js";import"./usePositioner-B147A8Ii.js";import"./DirectionContext-Dc4Jy2Ff.js";import"./useAnchoredPopupScrollLock-XDnOOSfx.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DSsqTgBz.js";import"./composite-DrRmP47D.js";import"./CSPContext-DJPcUyVj.js";import"./sparkles-CXnkY0f2.js";import"./text-HL-q9T_f.js";import"./useRender-CO_zsSq4.js";import"./plus-BfZlfYly.js";import"./book-open-Ci2C57Em.js";import"./book-CudoypWr.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-BPjcjOUp.js";import"./TooltipProvider-BYF_FbCe.js";import"./store-B98-6tlw.js";import"./safePolygon-ClMAk9t7.js";import"./useFocus-B4Uiz2DC.js";import"./usePopupHandleStore-CQCOiGMH.js";import"./FloatingPortalLite-B8bQKbM0.js";import"./textarea-eeMeu3F8.js";import"./menu-parts-C8W7yZY7.js";import"./chevron-right-BORiE7ak.js";import"./circle-1N0kKWMQ.js";import"./MenuSubmenuTrigger-CHlwiM9z.js";import"./useTriggerSwitchTransition-8Ro3kQvs.js";import"./getHighlightReason-1WICcWM0.js";import"./Separator-C6q-elzP.js";import"./input-DPZOC8Zw.js";import"./Input-94NlDD3c.js";import"./MenuList-CoGn5CTn.js";import"./CompositeItem-CWpt5v7Z.js";import"./useCompositeItem-B_Uvmwea.js";import"./useTriggerFocusGuards-CQGYni5L.js";import"./filter-CRUDjPqx.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CvVSGSD0.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
