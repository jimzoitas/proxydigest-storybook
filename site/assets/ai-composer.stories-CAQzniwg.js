import{j as e,r as m}from"./iframe-DSBlVsdd.js";import{A as v,a as B,b as C}from"./ai-composer-_gBxde7i.js";import{P as R,a as E,b as k}from"./prompt-input-Cmn9Pcg6.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CNjUy-dY.js";import"./preload-helper-PPVm8Dsz.js";import"./button-B-UGUMN_.js";import"./indicator-D40yV8rX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DhKp58Qp.js";import"./useButton-bywwXgLg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./useRenderElement-DaemTGC-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Brl3NgQ3.js";import"./createLucideIcon-3LlaHaDx.js";import"./square-AfJlNSxt.js";import"./arrow-up-gv7UySyQ.js";import"./select-CEqH39gi.js";/* empty css                    */import"./chevron-down-n5Yya_sH.js";import"./floating-BNEmHnI0.js";import"./check-DqbUCEgx.js";import"./icon-ByfjO03q.js";import"./SelectSeparator-Cdmh9Cus.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DxshvTjW.js";import"./reason-parts-PRaFrkBu.js";import"./FloatingRootStore-R3R9gDoI.js";import"./useOpenChangeComplete-BlXnXrUA.js";import"./index-C9dlOU84.js";import"./index-CMJYfz5U.js";import"./useAnimationFrame-DgPJ8S80.js";import"./useOnMount-DjVxe8j-.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-VDJFEDQB.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-u83oS6O1.js";import"./with-selector-2q6xPoVw.js";import"./useTimeout-EDNHkg4E.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-oMmTXyce.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B0h35ySc.js";import"./useValueAsRef-CiaYxANv.js";import"./useSetFieldFocused-j6pDf1xK.js";import"./useBaseUiId-BKOXeksE.js";import"./getPseudoElementBounds-ZK8FPevn.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C1bOaABk.js";import"./useOpenInteractionType-Cei9atMq.js";import"./useTypeahead-CbWJBE4Z.js";import"./inertValue-CjnH6TKm.js";import"./CompositeList-CVEkbdgU.js";import"./useCompositeListItem-CQZeX4UR.js";import"./usePositioner-C2LXMNxA.js";import"./DirectionContext-FvMcCCQW.js";import"./useAnchoredPopupScrollLock-BEa0IJoy.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BFnezDBT.js";import"./composite-DrRmP47D.js";import"./CSPContext-D525ZKDF.js";import"./sparkles-DxfpEhd6.js";import"./text-CuV0N1CP.js";import"./useRender-C8VoL5ca.js";import"./paperclip-BzAmjVjB.js";import"./plus-Bd8ILkHE.js";import"./book-open-BtFt4dhL.js";import"./book-CUJMAOo-.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-jAkKxVaA.js";import"./TooltipProvider-DcTCq-rv.js";import"./store-BGKfuUqf.js";import"./safePolygon-CV7GmAWG.js";import"./useFocus-D92HrWSp.js";import"./usePopupHandleStore-BZTuKvIe.js";import"./FloatingPortalLite-Dac1osWJ.js";import"./textarea-Dgzg0Anc.js";import"./menu-parts-Bqim5zMl.js";import"./chevron-right-DwWAX40R.js";import"./circle-BGztooFL.js";import"./MenuSubmenuTrigger-AxCFlN40.js";import"./useTriggerSwitchTransition-BkJfriRh.js";import"./getHighlightReason-OvCJ7-WA.js";import"./Separator-SsVmlmaM.js";import"./input--OamBYOM.js";import"./Input-pNaYToeG.js";import"./MenuList-Ckf93kwH.js";import"./CompositeItem-BA28XnXt.js";import"./useCompositeItem-Chp16kmx.js";import"./useTriggerFocusGuards-Tl0oAaDS.js";import"./filter-gAvlXBEF.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DfGCyyRd.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
