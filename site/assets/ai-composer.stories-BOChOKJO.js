import{j as e,r as m}from"./iframe-C0bvcu5-.js";import{A as v,a as B,b as C}from"./ai-composer-B3sJPnuC.js";import{P as R,a as E,b as k}from"./prompt-input-trHlH7FH.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-W2QPocwM.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BgSRHB09.js";import"./indicator-CSIfeDmA.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Bx0z3sLR.js";import"./useButton-DLSAiVHl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BVewgFmZ.js";import"./useRenderElement-C2gk2x9g.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-D7mZOh4i.js";import"./createLucideIcon-DMzETc0P.js";import"./square-C1sjWY9o.js";import"./arrow-up-Cb0wi8iT.js";import"./select-Bw1AqJQr.js";/* empty css                    */import"./chevron-down-xlZP7CLH.js";import"./floating-BNEmHnI0.js";import"./check-_xkggLkQ.js";import"./icon-BSunE6PP.js";import"./SelectSeparator-DOygOXOU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BRYGtTGo.js";import"./reason-parts-CrEA8qA-.js";import"./FloatingRootStore-0_wDsPUn.js";import"./useOpenChangeComplete-Dcs8PMF0.js";import"./index-BsYJxw-U.js";import"./index-DA-P1CVm.js";import"./useAnimationFrame-bVAcItaH.js";import"./useOnMount-DELtq7Qa.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CKKiWn-K.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-2VbyoRbP.js";import"./with-selector-BGN-894B.js";import"./useTimeout-CBUbJ5Vp.js";import"./useTransitionStatus-oLds7LT1.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-H2B-rUBO.js";import"./useValueAsRef-CsMKhEen.js";import"./useSetFieldFocused-B0xvmruU.js";import"./useBaseUiId-CMEm2ptJ.js";import"./getPseudoElementBounds-ayGkbrX3.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-KnxDNrtE.js";import"./useOpenInteractionType-e1f8aXsf.js";import"./useTypeahead-D5ZjfKaN.js";import"./inertValue-BShNnttv.js";import"./CompositeList-BQ-Vqrh-.js";import"./useCompositeListItem-6eQDQR8h.js";import"./usePositioner-Dqz-Kduu.js";import"./DirectionContext-cKO4YBU6.js";import"./useAnchoredPopupScrollLock-DzGioaOr.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Dt210IFC.js";import"./composite-DrRmP47D.js";import"./CSPContext-ysOaad6A.js";import"./sparkles-CAwyl0QW.js";import"./text-DUzByTmq.js";import"./tooltip-xgjbSIr8.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-Bqj1OQSz.js";import"./store-BuwtRqYM.js";import"./safePolygon-73KSv2aG.js";import"./useFocus-B34mLBJu.js";import"./usePopupHandleStore-BqUf0EJs.js";import"./FloatingPortalLite-BkQ6CMnB.js";import"./useRender-CUmWKEfo.js";import"./paperclip-Bjledri-.js";import"./plus-5GFKJLti.js";import"./book-open-BD4yb2sG.js";import"./book-zsJZu3sj.js";import"./textarea-CK8Bw6nh.js";import"./menu-parts-uX4Jo2sv.js";import"./chevron-right-DVS5ylEY.js";import"./circle-Oo7ISjeR.js";import"./MenuSubmenuTrigger-CToyLjar.js";import"./useTriggerSwitchTransition-CSUh0uAH.js";import"./getHighlightReason-SDt5WJeX.js";import"./Separator-JuH_Ln1E.js";import"./input-BsNoB-3c.js";import"./Input-DbdvMJy6.js";import"./MenuList-DpSJm_Xq.js";import"./CompositeItem-_5GWa-mO.js";import"./useCompositeItem-BmimBd9y.js";import"./useTriggerFocusGuards-CXeIj73Y.js";import"./filter-CFAVBtF2.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CG0ZOhLA.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
