import{j as e,r as m}from"./iframe-B7ew1KqZ.js";import{A as v,a as B,b as C}from"./ai-composer-DJZguGmt.js";import{P as R,a as E,b as k}from"./prompt-input-h6WA2XAR.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-BsyOZVAX.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CU1dxtCe.js";import"./indicator-D6GeKB19.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-D7DQeYuA.js";import"./useButton-pCuP0jwg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DJwqI4J5.js";import"./useRenderElement-D2uyA3TO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BWG3lhAo.js";import"./createLucideIcon-Ba4d2DuS.js";import"./square-B7ASqQv7.js";import"./arrow-up-CzfhuSE1.js";import"./select-rkeWKLQ0.js";/* empty css                    */import"./chevron-down-B_fNjLty.js";import"./floating-BNEmHnI0.js";import"./check-aJuQxJlx.js";import"./icon-BsowXipQ.js";import"./SelectSeparator-9xMId12R.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-D8fVd_SE.js";import"./reason-parts-CIvHH7Kc.js";import"./FloatingRootStore-Cs2LH6li.js";import"./useOpenChangeComplete-KpC2y6E3.js";import"./index-CC7gbseE.js";import"./index-BzsjNb5y.js";import"./useAnimationFrame-BEuQZfdZ.js";import"./useOnMount-DaL8K-Z9.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DpYD4_ve.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cn1KG03w.js";import"./with-selector-C3QkLdGR.js";import"./useTimeout-CfWdj98v.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D0ou-Zz-.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BLNAja8R.js";import"./useValueAsRef-BQwSWYzE.js";import"./useLabelableId-DQZf3669.js";import"./useBaseUiId-iw4CRLs5.js";import"./getPseudoElementBounds-DyeLsp6D.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-D1_4qTeX.js";import"./useOpenInteractionType-CvcVO_jK.js";import"./useTypeahead-CrL6DBQc.js";import"./inertValue-D66w4CZ3.js";import"./CompositeList-CngaXiKR.js";import"./useCompositeListItem-DNFoTaKJ.js";import"./usePositioner-DenbNIYD.js";import"./DirectionContext-C5u2Ao2v.js";import"./useAnchoredPopupScrollLock-DEa911Hm.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-D7Al92qC.js";import"./composite-DrRmP47D.js";import"./CSPContext-C7CbdROo.js";import"./sparkles-B8d--lCF.js";import"./text-CK7MCmhe.js";import"./useRender-BahDfjZA.js";import"./plus-DdVwZ1T-.js";import"./book-open-q1xj_eQ2.js";import"./book-CA_Doldg.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DgjOIOob.js";import"./TooltipProvider-By4ahqaY.js";import"./store-CSM1eWxG.js";import"./safePolygon-UTGOJ5b4.js";import"./useFocus-LvmSPLMz.js";import"./usePopupHandleStore-BiU2DMko.js";import"./FloatingPortalLite-B7slV6ZQ.js";import"./textarea-CgTS43rn.js";import"./menu-parts-Bjdk-gM6.js";import"./chevron-right-CI6zMaRW.js";import"./circle-DGB-B4Ad.js";import"./MenuSubmenuTrigger-D4MJ-yo3.js";import"./useTriggerSwitchTransition-BFb0bCWa.js";import"./getHighlightReason-BE4PTSLn.js";import"./Separator-CMqpGLPy.js";import"./input-CQEVOzhN.js";import"./Input-HPZBXB_b.js";import"./MenuList-DUu0h092.js";import"./CompositeItem-DlCd3y3K.js";import"./useCompositeItem-DnMdcc7V.js";import"./useTriggerFocusGuards-aJ2Wfl3Z.js";import"./filter-B3q9kvc3.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-D-u0lC9E.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
