import{j as e,r as m}from"./iframe-CfKBnCUd.js";import{A as v,a as B,b as C}from"./ai-composer-irrVjgYp.js";import{P as R,a as E,b as k}from"./prompt-input-WTtzGut6.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CBSDTcM3.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BfLUwQg0.js";import"./indicator-273r6fIa.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BUg9ec9J.js";import"./useButton-BAU3lwms.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BglMdVdz.js";import"./useRenderElement-Dmrbhuur.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BOtkCW1F.js";import"./createLucideIcon-CshIKdXh.js";import"./square-BiRxyy7Z.js";import"./arrow-up-BbyyM4CT.js";import"./select-CDyN90ef.js";/* empty css                    */import"./chevron-down-CrXzFADO.js";import"./floating-BNEmHnI0.js";import"./check-CRLqy4Yb.js";import"./icon-DHZX7Dmb.js";import"./SelectSeparator-v1DwWunr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Nf5g50On.js";import"./reason-parts-DSiXyT6r.js";import"./FloatingRootStore-DsE4WGBW.js";import"./useOpenChangeComplete-BojOYX_D.js";import"./index-DUJ6hegu.js";import"./index-CGR0KIYx.js";import"./useAnimationFrame-C-xyWkvy.js";import"./useOnMount-DtaYkCmB.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DQ6uVMVH.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BOwTw7pb.js";import"./with-selector-DSY6396l.js";import"./useTimeout-C5NVk_HA.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-tPLCSNkN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BCAwVKx8.js";import"./useValueAsRef-DhMwZSuy.js";import"./useLabelableId-BD_19kZD.js";import"./useBaseUiId-BiWTZ0sb.js";import"./getPseudoElementBounds-BYwuGmpq.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-PTVN_jcE.js";import"./useOpenInteractionType-DsiEx0sn.js";import"./useTypeahead-D7d3s3dZ.js";import"./inertValue-DysnPYIo.js";import"./CompositeList-4X1oIyy1.js";import"./useCompositeListItem-x6AQpEg3.js";import"./usePositioner-9fPbnh5E.js";import"./DirectionContext-kyJDBViA.js";import"./useAnchoredPopupScrollLock-CMa3NISR.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BV7xBPcd.js";import"./composite-DrRmP47D.js";import"./CSPContext-Bye3Qbu9.js";import"./sparkles-C2X8x4Qa.js";import"./text-Bh-qxMWP.js";import"./useRender-DMd5YUHM.js";import"./plus-evljsMjN.js";import"./book-open-Bck9BKMy.js";import"./book-DN0477-T.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-C67VhfSM.js";import"./TooltipProvider-CtmHUHec.js";import"./store-D4wyFsu9.js";import"./safePolygon-E1fGsQy2.js";import"./useFocus-BgOUS6ej.js";import"./usePopupHandleStore-B00NbtTL.js";import"./FloatingPortalLite-D6I1jRrr.js";import"./textarea-BfAMOMGL.js";import"./menu-parts-DwTLb5l0.js";import"./chevron-right-CqKLGPpC.js";import"./circle-DIVD13K9.js";import"./MenuSubmenuTrigger-DUCkeMEO.js";import"./useTriggerSwitchTransition-DtEeM4lj.js";import"./getHighlightReason-D-774ehD.js";import"./Separator-Ce8iWL-h.js";import"./input-DjJ-o39B.js";import"./Input-CD3ef0pz.js";import"./MenuList-Duux0EAT.js";import"./CompositeItem-B90Tiwf9.js";import"./useCompositeItem-Dbyf6oOH.js";import"./useTriggerFocusGuards-DiFVs4Hn.js";import"./filter-C0Uv_dSo.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-B_uYDO64.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
