import{j as i,r as m}from"./iframe-Cm8XDXTZ.js";import{S as l,F as p}from"./single-choice-filter-D2jChv3_.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-mlRZF-K6.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CsCQpVUg.js";import"./createLucideIcon-By-PM0Zb.js";import"./AccordionPanel-DleXubAS.js";import"./useControlled-BwcymcCd.js";import"./useIsoLayoutEffect-CndzBRSb.js";import"./useRenderElement-D7iaB06C.js";import"./CompositeList-D2LZTSBu.js";import"./useCompositeListItem-CIyro01p.js";import"./useBaseUiId-Bf3Ir72F.js";import"./reason-parts-D2rMawbO.js";import"./useCollapsiblePanel-DEaWxrZX.js";import"./useTransitionStatus-BcVNt6sM.js";import"./useAnimationFrame-XHleqANX.js";import"./useOnMount-B8gkOYIQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BlAYcMUM.js";import"./useValueAsRef-B29S8KL-.js";import"./useOpenChangeComplete-DYXpVcpa.js";import"./index-316G9KSM.js";import"./index-CfxTaUhc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-C-4nx-XH.js";import"./RadioGroup-DttiUiSq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BB4TMaGU.js";import"./CompositeRoot-fARlqPaX.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CpxcLS4n.js";import"./CompositeItem-CXp6sSNe.js";import"./useCompositeItem-Dc0DkXOm.js";import"./FieldItemContext-SrSNS8p3.js";import"./useAriaLabelledBy-DqqONaCJ.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-7c5gkoeD.js";import"./radio-group-CM93OkeA.js";/* empty css                 */import"./check-D9QzpFJh.js";import"./circle-ftDvbsuV.js";import"./RadioIndicator-PI1GMOHT.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
