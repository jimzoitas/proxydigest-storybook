import{j as i,r as m}from"./iframe-CePv-lBW.js";import{S as l,F as p}from"./single-choice-filter-CL3rGpg2.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DZv4_2b2.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DC81Za3x.js";import"./createLucideIcon-DiXqwjyw.js";import"./AccordionPanel-DS39TpMD.js";import"./useControlled-DOntP4aX.js";import"./useIsoLayoutEffect-CUC3MhZW.js";import"./useRenderElement-CMBnKgDV.js";import"./CompositeList-D0xMZE7u.js";import"./useCompositeListItem-B_g9J-wp.js";import"./useBaseUiId-CADWuBAL.js";import"./reason-parts-Bw5MM_FC.js";import"./useCollapsiblePanel-BolRFek6.js";import"./useTransitionStatus-4LO6T39z.js";import"./useAnimationFrame-CN-Wwo8Y.js";import"./useOnMount-CWOdLxsK.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DPofB2XJ.js";import"./useValueAsRef-MDqLawUC.js";import"./useOpenChangeComplete-DXzu0P9L.js";import"./index-CRbCcA_c.js";import"./index-Cek0URo6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-D8Q-0Sn6.js";import"./RadioGroup-CDioLDAW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BzEkQ8LV.js";import"./CompositeRoot-DdvJWxVQ.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-iQf1EVj6.js";import"./CompositeItem-DOMphVE4.js";import"./useCompositeItem-RqZGW3jx.js";import"./FieldItemContext-BeN60qNr.js";import"./useAriaLabelledBy-D1gmMgVk.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-H0fOaYiV.js";import"./radio-group-DFA4cjWb.js";/* empty css                 */import"./check-VoNny95e.js";import"./circle-BOHTmLyW.js";import"./RadioIndicator-Dis_PGMJ.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
