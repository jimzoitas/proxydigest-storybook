import{j as i,r as m}from"./iframe-6aJQYJQo.js";import{S as l,F as p}from"./single-choice-filter-V3N3t0BW.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BmA-wg7k.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Bmto9riO.js";import"./createLucideIcon-CQ1q-0TN.js";import"./AccordionPanel-y39Xz8HP.js";import"./useControlled-C0eeEUcc.js";import"./useIsoLayoutEffect-C6PZb8P5.js";import"./useRenderElement-D7et4dL4.js";import"./CompositeList-BlohWO_d.js";import"./useCompositeListItem-BiOEV5D9.js";import"./useBaseUiId-DPksKcA3.js";import"./reason-parts-BhGAxPkM.js";import"./useCollapsiblePanel--htlliw3.js";import"./useTransitionStatus-jtUCUGUd.js";import"./useAnimationFrame-irYD2pR_.js";import"./useOnMount-DDC98N_5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-B5lX-Yg8.js";import"./useValueAsRef-DDHfkRFG.js";import"./useOpenChangeComplete-CdjPkcCj.js";import"./index-BA9BZhRu.js";import"./index-C-S8KWs4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Bmx4PVjf.js";import"./RadioGroup-CIGq8QrT.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CMJhTheE.js";import"./CompositeRoot-zASVdTpS.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Dc_f6m_M.js";import"./CompositeItem-JLSpRYKE.js";import"./useCompositeItem-BbCT3fjZ.js";import"./FieldItemContext-CtHkDmiS.js";import"./useAriaLabelledBy-DHi5RhjS.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DHlkswCE.js";import"./radio-group-bCAVvgfo.js";/* empty css                 */import"./check-DME-va1N.js";import"./circle-CiFf-r0H.js";import"./RadioIndicator-CEkFUqR2.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
