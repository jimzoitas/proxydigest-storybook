import{j as e,r as m}from"./iframe-C9cf-w0u.js";import{A as v,a as B,b as C}from"./ai-composer-CXAKxNy1.js";import{P as R,a as E,b as k}from"./prompt-input-Duwg2MOU.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-B-2NE9ai.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Dtq7eBGb.js";import"./indicator-D55vlbhT.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CLdYgmad.js";import"./useButton-PoXV5sUx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./useRenderElement-Zvaqxior.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CRSTQx_I.js";import"./createLucideIcon-DY0u1_Rk.js";import"./square-BO0q_AGf.js";import"./arrow-up-C5GdoiSb.js";import"./select-Bi4R_wCU.js";/* empty css                    */import"./chevron-down-CRZBky9B.js";import"./floating-BNEmHnI0.js";import"./check-ILXQMYyy.js";import"./icon-Cy5fsoA9.js";import"./SelectSeparator-DJ2n4HCK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-ChT8bKs2.js";import"./reason-parts-B9khEa39.js";import"./FloatingRootStore-DA4j6IZu.js";import"./useOpenChangeComplete-Dot0EBjZ.js";import"./index-DCWpSku4.js";import"./index-y1qCSHn0.js";import"./useAnimationFrame-CfKrdLZm.js";import"./useOnMount-Doidugi8.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-B-XB5TZ-.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DVxLxI68.js";import"./with-selector-BcQO5I4c.js";import"./useTimeout-p4W3nE0m.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DqqbQNdN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BlFvySRr.js";import"./useValueAsRef-BvJk970x.js";import"./useSetFieldFocused-ETXjDONa.js";import"./useBaseUiId-CIt-yzM5.js";import"./getPseudoElementBounds-fA4GD88C.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CNNkQZ8d.js";import"./useOpenInteractionType-CuYylkTt.js";import"./useTypeahead-BBPGjCeU.js";import"./inertValue-sY_AGGYa.js";import"./CompositeList-DtblwYfT.js";import"./useCompositeListItem-CC3Pikzh.js";import"./usePositioner-Cqq7RkNY.js";import"./DirectionContext-C322lPPs.js";import"./useAnchoredPopupScrollLock-Cbp0URBG.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-doA_nveq.js";import"./composite-DrRmP47D.js";import"./CSPContext-CMsuBz1H.js";import"./sparkles-BN6Jm5zU.js";import"./text-Bcqe057l.js";import"./useRender-yNoMn6AN.js";import"./paperclip-CE4zmA3i.js";import"./plus-fAr7KaI3.js";import"./book-open-DEo_cZYQ.js";import"./book-BdxDI1bW.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-BvjXz9uv.js";import"./TooltipProvider-BiZMVB8Z.js";import"./store-G_Cd1I7x.js";import"./safePolygon-CI9jh4Qo.js";import"./useFocus-BW8Ni4bL.js";import"./usePopupHandleStore-CHHfOHM0.js";import"./FloatingPortalLite-TarZojBY.js";import"./textarea-Bx__msN1.js";import"./menu-parts-Dou6KDGC.js";import"./chevron-right-ZASZ7P09.js";import"./circle-Hd9Z3S_X.js";import"./MenuSubmenuTrigger-B8CNQZ2z.js";import"./useTriggerSwitchTransition-OtcxEoIa.js";import"./getHighlightReason-aGUIIE8U.js";import"./Separator-BTbluFIt.js";import"./input-DECAcvfJ.js";import"./Input-CAtxFxBF.js";import"./MenuList-BNb05Tyc.js";import"./CompositeItem-PghacWNb.js";import"./useCompositeItem-BZzCH96W.js";import"./useTriggerFocusGuards-CR4KkgSs.js";import"./filter-dPQbQsUO.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DjgmBsmM.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
